const user = {
    name: 'João',
    sayHi: function() {
        return `Olá, eu sou ${this.name}!`;
    }
};


console.log(user.sayHi()); 