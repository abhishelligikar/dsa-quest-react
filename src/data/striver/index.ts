import type { StriverModule } from '../../types'
import arrays from './arrays'
import binarySearch from './binary-search'
import binaryTrees from './binary-trees'
import bitManipulation from './bit-manipulation'
import bst from './bst'
import dp from './dp'
import graphs from './graphs'
import greedy from './greedy'
import hashing from './hashing'
import heaps from './heaps'
import linkedList from './linked-list'
import mathematics from './mathematics'
import recursionBacktracking from './recursion-backtracking'
import slidingWindow from './sliding-window'
import stackQueue from './stack-queue'
import strings from './strings'
import tries from './tries'

export const striverModules: StriverModule[] = [
  arrays,
  hashing,
  binarySearch,
  slidingWindow,
  recursionBacktracking,
  linkedList,
  stackQueue,
  greedy,
  heaps,
  binaryTrees,
  bst,
  graphs,
  dp,
  tries,
  strings,
  bitManipulation,
  mathematics,
]

export const striverProblems = striverModules.flatMap((module) =>
  module.patterns.flatMap((pattern) => pattern.problems),
)

export const striverCount = striverProblems.length
export const striverModuleCount = striverModules.length

export function moduleProblemCount(module: StriverModule) {
  return module.patterns.reduce((total, pattern) => total + pattern.problems.length, 0)
}
