function validateNumber(n) {
    if (typeof n === 'number') {
        return true;
    } else {
        throw new Error('O parâmetro deve ser um número.');
    }
}


console.log(validateNumber(5));