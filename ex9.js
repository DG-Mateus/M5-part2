function calculate(a, b, callback) {
    return callback(a, b);
}


console.log(calculate(5, 3, (x, y) => x + y));