/**
 * math-b.js - Custom Math Extension Library
 * Extends the global Math object with BigInt Pi calculation, statistics,
 * number theory utilities, and angle conversions.
 */
(function (root) {
  'use strict';

  /**
   * Internal helper: Euclidean algorithm for two non-negative integers.
   * @param {number} a
   * @param {number} b
   * @returns {number}
   */
  function gcdTwo(a, b) {
    let x = Math.abs(a);
    let y = Math.abs(b);
    while (y !== 0) {
      const t = y;
      y = x % y;
      x = t;
    }
    return x;
  }

  /**
   * Internal helper: Primality test for a single integer.
   * @param {number} n
   * @returns {boolean}
   */
  function isPrime(n) {
    if (!Number.isInteger(n) || n < 2) return false;
    if (n === 2 || n === 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (let i = 5; i * i <= n; i += 6) {
      if (n % i === 0 || n % (i + 2) === 0) return false;
    }
    return true;
  }

  /**
   * Internal helper: BigInt arctan(1/x) * scale using Machin's Taylor series.
   * @param {bigint} invX
   * @param {bigint} scale
   * @returns {bigint}
   */
  function arccotBigInt(invX, scale) {
    const x2 = invX * invX;
    let term = scale / invX;
    let sum = term;
    let n = 1n;
    let sign = -1n;

    while (term !== 0n) {
      term = term / x2;
      const denom = 2n * n + 1n;
      const delta = term / denom;
      if (delta === 0n) break;
      sum += sign * delta;
      sign = -sign;
      n += 1n;
    }
    return sum;
  }

  /**
   * Computes Pi to `digits` decimal places using BigInt and Machin's formula:
   * pi / 4 = 4 * arccot(5) - arccot(239)
   * @param {number} [digits=100] - Number of digits after the decimal point.
   * @returns {string} Pi formatted as a decimal string (e.g. "3.14159...").
   */
  Math.bPi = function bPi(digits = 100) {
    if (!Number.isInteger(digits) || digits < 0) {
      throw new RangeError('digits must be a non-negative integer');
    }
    if (digits === 0) return '3';

    const guard = 20;
    const totalDigits = BigInt(digits + guard);
    const scale = 10n ** totalDigits;

    const piScaled = 4n * (4n * arccotBigInt(5n, scale) - arccotBigInt(239n, scale));
    const trimmed = piScaled / 10n ** BigInt(guard);
    const str = trimmed.toString();

    const intPart = str.slice(0, str.length - digits) || '0';
    const fracPart = str.slice(str.length - digits).padStart(digits, '0');
    return `${intPart}.${fracPart}`;
  };

  /**
   * Calculates the arithmetic mean (average) of the given numbers.
   * @param {...number} nums
   * @returns {number}
   */
  Math.Balance = function Balance(...nums) {
    if (nums.length === 0) return NaN;
    let sum = 0;
    for (let i = 0; i < nums.length; i++) {
      const val = Number(nums[i]);
      if (Number.isNaN(val)) return NaN;
      sum += val;
    }
    return sum / nums.length;
  };

  /**
   * Calculates the Greatest Common Divisor (GCD) of the given integers.
   * @param {...number} nums
   * @returns {number}
   */
  Math.GCD = function GCD(...nums) {
    if (nums.length === 0) return NaN;
    for (let i = 0; i < nums.length; i++) {
      if (!Number.isInteger(nums[i])) return NaN;
    }
    let result = Math.abs(nums[0]);
    for (let i = 1; i < nums.length; i++) {
      result = gcdTwo(result, nums[i]);
      if (result === 1) break;
    }
    return result;
  };

  /**
   * Calculates the Least Common Multiple (LCM) of the given integers.
   * @param {...number} nums
   * @returns {number}
   */
  Math.LCM = function LCM(...nums) {
    if (nums.length === 0) return NaN;
    for (let i = 0; i < nums.length; i++) {
      if (!Number.isInteger(nums[i])) return NaN;
    }
    let result = Math.abs(nums[0]);
    for (let i = 1; i < nums.length; i++) {
      const current = Math.abs(nums[i]);
      if (result === 0 || current === 0) return 0;
      result = (result / gcdTwo(result, current)) * current;
    }
    return result;
  };

  /**
   * Prime number utility.
   * - type === 'check': returns true if `n` is prime, false otherwise.
   * - type === 'num': returns the `n`-th prime number (1-indexed: 1 -> 2, 2 -> 3, ...).
   * @param {'num'|'check'} type
   * @param {number} n
   * @returns {number|boolean}
   */
  Math.prime = function prime(type, n) {
    if (type === 'check') {
      return isPrime(n);
    }
    if (type === 'num') {
      if (!Number.isInteger(n) || n < 1) return NaN;
      const smallPrimes = [2, 3, 5, 7, 11, 13];
      if (n <= smallPrimes.length) return smallPrimes[n - 1];

      // Upper bound via Rosser's theorem: p_n < n * (ln(n) + ln(ln(n)))
      const limit = Math.ceil(n * (Math.log(n) + Math.log(Math.log(n)))) + 10;
      const sieve = new Uint8Array(limit + 1);
      let count = 0;

      for (let i = 2; i <= limit; i++) {
        if (sieve[i] === 0) {
          count++;
          if (count === n) return i;
          if (i * i <= limit) {
            for (let j = i * i; j <= limit; j += i) {
              sieve[j] = 1;
            }
          }
        }
      }
      return NaN;
    }
    throw new TypeError("type must be 'num' or 'check'");
  };

  /**
   * Performs prime factorization on an integer >= 2.
   * @param {number} n
   * @returns {number[]} Array of prime factors in ascending order.
   */
  Math.breaknum = function breaknum(n) {
    if (!Number.isInteger(n) || n < 2) return [];
    const factors = [];
    let num = n;

    while (num % 2 === 0) {
      factors.push(2);
      num /= 2;
    }
    while (num % 3 === 0) {
      factors.push(3);
      num /= 3;
    }
    for (let i = 5; i * i <= num; i += 6) {
      while (num % i === 0) {
        factors.push(i);
        num /= i;
      }
      while (num % (i + 2) === 0) {
        factors.push(i + 2);
        num /= i + 2;
      }
    }
    if (num > 1) {
      factors.push(num);
    }
    return factors;
  };

  /**
   * Converts radians to degrees.
   * @param {number} rad
   * @returns {number}
   */
  Math.radToDeg = function radToDeg(rad) {
    return rad * (180 / Math.PI);
  };

  /**
   * Converts degrees to radians.
   * @param {number} deg
   * @returns {number}
   */
  Math.degToRad = function degToRad(deg) {
    return deg * (Math.PI / 180);
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = Math;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
