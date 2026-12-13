// =====================================================================
// Factorial
// ---------------------------------------------------------------------
// n! = 1 * 2 * 3 * ... * n;   0! = 1 (by definition)
// Time:  O(n)
// Space: O(1) iterative, O(n) recursive (call stack)
// Note: n! grows quickly. 21! exceeds Number.MAX_SAFE_INTEGER.
//   Use BigInt for larger n.
// =====================================================================

function factorialIterative(n) {
    if (n < 0) throw new Error('Factorial undefined for negative numbers');
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

function factorialRecursive(n) {
    if (n < 0) throw new Error('Factorial undefined for negative numbers');
    if (n <= 1) return 1;
    return n * factorialRecursive(n - 1);
}

// Version for very large n.
function factorialBigInt(n) {
    let result = 1n;
    for (let i = 2n; i <= BigInt(n); i++) {
        result *= i;
    }
    return result;
}

console.log(factorialIterative(5)); // 120
console.log(factorialRecursive(10)); // 3628800
console.log(factorialBigInt(25).toString()); // 15511210043330985984000000

module.exports = { factorialIterative, factorialRecursive, factorialBigInt };
