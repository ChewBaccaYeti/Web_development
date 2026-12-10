// =====================================================================
// Sieve of Eratosthenes
// ---------------------------------------------------------------------
// Idea: create an array [0..n] and mark composite numbers. For each prime p,
//       start at p*p and mark p*p, p*p+p, p*p+2p, ...
//       (smaller multiples were already marked by smaller primes).
// Time:  O(n log log n)
// Space: O(n)
// =====================================================================

/**
 * @param {number} n - inclusive upper bound
 * @returns {number[]} - all primes <= n
 */
function sieve(n) {
    if (n < 2) return [];

    // isPrime[i] = true if i is still considered prime.
    const isPrime = new Array(n + 1).fill(true);
    isPrime[0] = isPrime[1] = false;

    // If i*i > n, all remaining composites have already been marked.
    for (let i = 2; i * i <= n; i++) {
        if (isPrime[i]) {
            // Start at i*i as an optimization.
            for (let j = i * i; j <= n; j += i) {
                isPrime[j] = false;
            }
        }
    }

    // Collect the result.
    const primes = [];
    for (let i = 2; i <= n; i++) {
        if (isPrime[i]) primes.push(i);
    }
    return primes;
}

console.log(sieve(30)); // [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]

module.exports = sieve;
