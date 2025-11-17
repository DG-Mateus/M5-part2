function validateUser(name, age) {
    if (typeof name === 'string' && name.trim() !== '' && typeof age === 'number' && age >= 0) {
        return true;
    } else {
        return false;
    }
}

console.log(validateUser('João', 25));