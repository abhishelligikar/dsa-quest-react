import type { CodeChallenge, StriverTest } from '../types'

export interface TestResult {
  label: string
  pass: boolean
  actual?: unknown
  expected: unknown
  error?: string
}

export interface RunResult {
  ok: boolean
  error?: string
  timedOut?: boolean
  results: TestResult[]
  logs: string[]
}

const WORKER_SOURCE = `
self.onmessage = function (event) {
  var data = event.data || {};
  var tests = data.tests || [];
  var logs = [];
  function fmt(value) {
    try {
      if (typeof value === 'string') return value;
      if (typeof value === 'undefined') return 'undefined';
      return JSON.stringify(value);
    } catch (err) {
      return String(value);
    }
  }
  function log() {
    if (logs.length >= 25) return;
    var parts = [];
    for (var i = 0; i < arguments.length; i++) parts.push(fmt(arguments[i]));
    logs.push(parts.join(' '));
  }
  console.log = log;
  console.warn = log;
  console.error = log;

  function deepEqual(a, b) {
    if (a === b) return true;
    if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
    var aArray = Array.isArray(a);
    var bArray = Array.isArray(b);
    if (aArray !== bArray) return false;
    if (aArray) {
      if (a.length !== b.length) return false;
      for (var i = 0; i < a.length; i++) {
        if (!deepEqual(a[i], b[i])) return false;
      }
      return true;
    }
    var aKeys = Object.keys(a);
    var bKeys = Object.keys(b);
    if (aKeys.length !== bKeys.length) return false;
    for (var k = 0; k < aKeys.length; k++) {
      var key = aKeys[k];
      if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
      if (!deepEqual(a[key], b[key])) return false;
    }
    return true;
  }

  var fn;
  try {
    var factory = new Function(
      '"use strict";\\n' +
        data.code +
        '\\nreturn typeof ' + data.functionName + ' === "function" ? ' + data.functionName + ' : undefined;'
    );
    fn = factory();
  } catch (err) {
    self.postMessage({
      ok: false,
      error: 'Your code could not be loaded: ' + (err && err.message ? err.message : String(err)),
      results: [],
      logs: logs
    });
    return;
  }

  if (typeof fn !== 'function') {
    self.postMessage({
      ok: false,
      error: 'Could not find a function named ' + data.functionName + '. Keep the function name and try again.',
      results: [],
      logs: logs
    });
    return;
  }

  var results = [];
  for (var t = 0; t < tests.length; t++) {
    var test = tests[t];
    try {
      var actual = fn.apply(null, test.args);
      results.push({
        label: test.label,
        pass: deepEqual(actual, test.expected),
        actual: actual,
        expected: test.expected
      });
    } catch (err) {
      results.push({
        label: test.label,
        pass: false,
        actual: undefined,
        expected: test.expected,
        error: err && err.message ? err.message : String(err)
      });
    }
  }

  self.postMessage({ ok: true, results: results, logs: logs });
};
`

const TIME_LIMIT_MS = 3000

/**
 * Runs student code against a challenge's tests inside a Web Worker.
 * The worker is terminated on timeout, so infinite loops cannot freeze the page.
 */
export function runChallenge(
  code: string,
  challenge: CodeChallenge,
): Promise<RunResult> {
  return new Promise((resolve) => {
    if (typeof Worker === 'undefined') {
      resolve({
        ok: false,
        error: 'This browser does not support the code runner.',
        results: [],
        logs: [],
      })
      return
    }

    const blob = new Blob([WORKER_SOURCE], { type: 'text/javascript' })
    const url = URL.createObjectURL(blob)
    const worker = new Worker(url)
    let settled = false
    let timer: number | undefined

    const finish = (result: RunResult) => {
      if (settled) return
      settled = true
      if (timer !== undefined) window.clearTimeout(timer)
      worker.terminate()
      URL.revokeObjectURL(url)
      resolve(result)
    }

    timer = window.setTimeout(() => {
      finish({
        ok: false,
        timedOut: true,
        error: 'Time limit reached (3s). Is there an infinite loop?',
        results: [],
        logs: [],
      })
    }, TIME_LIMIT_MS)

    worker.onmessage = (event: MessageEvent<RunResult>) => finish(event.data)
    worker.onerror = (event) => {
      finish({
        ok: false,
        error: event.message || 'The code runner crashed.',
        results: [],
        logs: [],
      })
    }

    worker.postMessage({
      code,
      functionName: challenge.functionName,
      tests: challenge.tests,
    })
  })
}

const STRIVER_WORKER_SOURCE = `
var PRELUDE = [
  'function buildList(values) {',
  '  if (!values || values.length === 0) return null;',
  '  var head = { val: values[0], next: null };',
  '  var tail = head;',
  '  for (var i = 1; i < values.length; i++) { tail.next = { val: values[i], next: null }; tail = tail.next; }',
  '  return head;',
  '}',
  'function listToArray(head) {',
  '  var out = []; var node = head; var guard = 0;',
  '  while (node && guard < 1000) { out.push(node.val); node = node.next; guard++; }',
  '  return out;',
  '}',
  'function buildTree(values) {',
  '  if (!values || values.length === 0 || values[0] === null) return null;',
  '  var root = { val: values[0], left: null, right: null };',
  '  var queue = [root]; var index = 1;',
  '  while (queue.length > 0 && index < values.length) {',
  '    var node = queue.shift();',
  '    if (index < values.length) { var left = values[index++]; if (left !== null) { node.left = { val: left, left: null, right: null }; queue.push(node.left); } }',
  '    if (index < values.length) { var right = values[index++]; if (right !== null) { node.right = { val: right, left: null, right: null }; queue.push(node.right); } }',
  '  }',
  '  return root;',
  '}',
  'function treeToArray(root) {',
  '  if (!root) return [];',
  '  var out = []; var queue = [root];',
  '  while (queue.length > 0) { var node = queue.shift(); if (!node) { out.push(null); continue; } out.push(node.val); queue.push(node.left); queue.push(node.right); }',
  '  while (out.length > 0 && out[out.length - 1] === null) out.pop();',
  '  return out;',
  '}',
].join('\\n');

self.onmessage = function (event) {
  var data = event.data || {};
  var tests = data.tests || [];
  var logs = [];
  function fmt(value) {
    try {
      if (typeof value === 'string') return value;
      if (typeof value === 'undefined') return 'undefined';
      return JSON.stringify(value);
    } catch (err) {
      return String(value);
    }
  }
  function log() {
    if (logs.length >= 25) return;
    var parts = [];
    for (var i = 0; i < arguments.length; i++) parts.push(fmt(arguments[i]));
    logs.push(parts.join(' '));
  }
  console.log = log;
  console.warn = log;
  console.error = log;

  function deepEqual(a, b) {
    if (a === b) return true;
    if (typeof a === 'number' && typeof b === 'number' && isNaN(a) && isNaN(b)) return true;
    if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
    var aArray = Array.isArray(a);
    var bArray = Array.isArray(b);
    if (aArray !== bArray) return false;
    if (aArray) {
      if (a.length !== b.length) return false;
      for (var i = 0; i < a.length; i++) {
        if (!deepEqual(a[i], b[i])) return false;
      }
      return true;
    }
    var aKeys = Object.keys(a);
    var bKeys = Object.keys(b);
    if (aKeys.length !== bKeys.length) return false;
    for (var k = 0; k < aKeys.length; k++) {
      var key = aKeys[k];
      if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
      if (!deepEqual(a[key], b[key])) return false;
    }
    return true;
  }

  try {
    new Function('"use strict";\\n' + data.code);
  } catch (err) {
    self.postMessage({
      ok: false,
      error: 'Your code could not be loaded: ' + (err && err.message ? err.message : String(err)),
      results: [],
      logs: logs
    });
    return;
  }

  var results = [];
  for (var t = 0; t < tests.length; t++) {
    var test = tests[t];
    try {
      var factory = new Function(
        '"use strict";\\n' + data.code + '\\n' + PRELUDE + '\\n' + test.run
      );
      var actual = factory();
      results.push({
        label: test.label,
        pass: deepEqual(actual, test.expected),
        actual: actual,
        expected: test.expected
      });
    } catch (err) {
      results.push({
        label: test.label,
        pass: false,
        actual: undefined,
        expected: test.expected,
        error: err && err.message ? err.message : String(err)
      });
    }
  }

  self.postMessage({ ok: true, results: results, logs: logs });
};
`

/**
 * Runs a learner-edited Striver solution against its per-problem tests.
 * Each test is a small JS program that ends with `return`, executed in the
 * same scope as the solution inside a sandboxed Web Worker.
 */
export function runStriverTests(code: string, tests: StriverTest[]): Promise<RunResult> {
  return new Promise((resolve) => {
    if (typeof Worker === 'undefined') {
      resolve({
        ok: false,
        error: 'This browser does not support the code runner.',
        results: [],
        logs: [],
      })
      return
    }
    if (tests.length === 0) {
      resolve({
        ok: false,
        error: 'No tests are available for this problem yet.',
        results: [],
        logs: [],
      })
      return
    }

    const blob = new Blob([STRIVER_WORKER_SOURCE], { type: 'text/javascript' })
    const url = URL.createObjectURL(blob)
    const worker = new Worker(url)
    let settled = false
    let timer: number | undefined

    const finish = (result: RunResult) => {
      if (settled) return
      settled = true
      if (timer !== undefined) window.clearTimeout(timer)
      worker.terminate()
      URL.revokeObjectURL(url)
      resolve(result)
    }

    timer = window.setTimeout(() => {
      finish({
        ok: false,
        timedOut: true,
        error: 'Time limit reached (3s). Is there an infinite loop?',
        results: [],
        logs: [],
      })
    }, TIME_LIMIT_MS)

    worker.onmessage = (event: MessageEvent<RunResult>) => finish(event.data)
    worker.onerror = (event) => {
      finish({
        ok: false,
        error: event.message || 'The code runner crashed.',
        results: [],
        logs: [],
      })
    }

    worker.postMessage({ code, tests })
  })
}
