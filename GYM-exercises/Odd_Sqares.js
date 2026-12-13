function oddSquare(arr) {
    return arr.filter((x) => (x % 2 != 0) ? x : 0).map((x) => x**2);
}

console.log(oddSquare([1, 2, 3, 4, 5, 6]));
console.log(oddSquare([10, 15, 20, 25, 30]));