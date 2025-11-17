const operations = [
    (a, b) => a + b,  
    (a, b) => a - b,  
    (a, b) => a * b   
];


operations.forEach(op => {
    console.log(op(4, 2));
});
