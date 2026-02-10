const getFibonacci = (n) => {
    if (typeof n !== 'number' || n < 0) return [];
    if (n === 0) return [];
    if (n === 1) return [0];
    
    const series = [0, 1];
    while (series.length < n) {
        const next = series[series.length - 1] + series[series.length - 2];
        series.push(next);
    }
    return series;
};

const isPrime = (num) => {
    if (num <= 1) return false;
    if (num <= 3) return true;
    if (num % 2 === 0 || num % 3 === 0) return false;
    for (let i = 5; i * i <= num; i += 6) {
        if (num % i === 0 || num % (i + 2) === 0) return false;
    }
    return true;
};

const getPrimes = (arr) => {
    if (!Array.isArray(arr)) return [];
    return arr.filter(num => typeof num === 'number' && Number.isInteger(num) && isPrime(num));
};

const gcd = (a, b) => {
    while (b) {
        [a, b] = [b, a % b];
    }
    return a;
};

const getHCF = (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) return null;
    let result = arr[0];
    for (let i = 1; i < arr.length; i++) {
        result = gcd(result, arr[i]);
    }
    return result;
};

const lcm = (a, b) => {
    if (a === 0 || b === 0) return 0;
    return Math.abs(a * b) / gcd(a, b);
};

const getLCM = (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) return null;
    let result = arr[0];
    for (let i = 1; i < arr.length; i++) {
        result = lcm(result, arr[i]);
    }
    return result;
};

module.exports = {
    getFibonacci,
    getPrimes,
    getHCF,
    getLCM
};
