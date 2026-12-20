import type { StriverModule } from '../../types'

const mathematics: StriverModule = {
  id: 'mathematics',
  name: 'Mathematics',
  emoji: '➗',
  blurb: 'Number theory essentials, starting with primes and sieves.',
  patterns: [
    {
      name: 'Number Theory',
        description: "Number theory studies integers and their properties. The Sieve of Eratosthenes marks composite numbers in O(n log log n) by crossing out multiples of each prime starting from its square. Used for primality testing and factorization.",
        keyConcepts: ["Prime and composite","Sieve of Eratosthenes","O(n log log n) sieve","Trial division up to √n","GCD and LCM"],
      problems: [
        {
          id: 179,
          title: 'Print all primes till N',
          slug: 'print-all-primes-till-n',
          difficulty: 'Core',
          summary:
            'Given an integer n, return every prime number from 2 up to n in increasing order.',
          examples: [
            { input: 'n = 10', output: '[2,3,5,7]' },
            { input: 'n = 20', output: '[2,3,5,7,11,13,17,19]' },
          ],
          approach:
            'Start by assuming every number from 2 to n is prime. For each prime found, cross out its multiples beginning at its square, because smaller multiples were already removed by smaller primes. Repeat only while the base value squared is at most n. The numbers that are never crossed out must be prime, since every composite has a factor no larger than its square root.',
          code: `function sieveOfEratosthenes(n) {
  if (n < 2) return []

  const isPrime = new Array(n + 1).fill(true)
  isPrime[0] = false
  isPrime[1] = false

  for (let i = 2; i * i <= n; i++) {
    if (isPrime[i]) {
      for (let j = i * i; j <= n; j += i) {
        isPrime[j] = false
      }
    }
  }

  const primes = []

  for (let i = 2; i <= n; i++) {
    if (isPrime[i]) {
      primes.push(i)
    }
  }

  return primes
}`,
          solutions: [
            {
              language: 'typescript',
              label: 'TypeScript',
              code: `function sieveOfEratosthenes(n: number): number[] {
  if (n < 2) return []

  const isPrime: boolean[] = new Array(n + 1).fill(true)
  isPrime[0] = false
  isPrime[1] = false

  for (let i = 2; i * i <= n; i++) {
    if (isPrime[i]) {
      for (let j = i * i; j <= n; j += i) {
        isPrime[j] = false
      }
    }
  }

  const primes: number[] = []

  for (let i = 2; i <= n; i++) {
    if (isPrime[i]) {
      primes.push(i)
    }
  }

  return primes
}`,
              runnable: false,
            },
            {
              language: 'csharp',
              label: 'C#',
              code: `using System;
using System.Collections.Generic;

public class Solution {
  public IList<int> SieveOfEratosthenes(int n) {
    if (n < 2) return new List<int>();

    var isPrime = new bool[n + 1];
    Array.Fill(isPrime, true);
    isPrime[0] = false;
    isPrime[1] = false;

    for (int i = 2; i * i <= n; i++) {
      if (isPrime[i]) {
        for (int j = i * i; j <= n; j += i) {
          isPrime[j] = false;
        }
      }
    }

    var primes = new List<int>();

    for (int i = 2; i <= n; i++) {
      if (isPrime[i]) {
        primes.Add(i);
      }
    }

    return primes;
  }
}`,
              runnable: false,
            },
            {
              language: 'python',
              label: 'Python',
              code: `def sieve_of_eratosthenes(n: int) -> list[int]:
    if n < 2:
        return []

    is_prime = [True] * (n + 1)
    is_prime[0] = False
    is_prime[1] = False

    i = 2
    while i * i <= n:
        if is_prime[i]:
            for j in range(i * i, n + 1, i):
                is_prime[j] = False
        i += 1

    primes = []

    for i in range(2, n + 1):
        if is_prime[i]:
            primes.append(i)

    return primes`,
              runnable: false,
            },
          ],
          time: 'O(n log log n)',
          space: 'O(n)',
          takeaway: 'Crossing out multiples from each prime&rsquo;s square leaves exactly the primes unmarked.',
          tests: [
            {
              label: 'primes up to 10',
              run: 'return sieveOfEratosthenes(10)',
              expected: [2, 3, 5, 7],
            },
            {
              label: 'primes up to 20',
              run: 'return sieveOfEratosthenes(20)',
              expected: [2, 3, 5, 7, 11, 13, 17, 19],
            },
            {
              label: 'primes up to 1 returns empty',
              run: 'return sieveOfEratosthenes(1)',
              expected: [],
            },
          ],
        },
      ],
    },
  ],
}

export default mathematics
