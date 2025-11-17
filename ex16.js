// Objeto com método arrow
const objArrow = {
    name: 'Arrow',
    sayThis: () => {
        console.log('Arrow this:', this); // 'this' refere-se ao contexto léxico (geralmente window/global)
    }
};

// Objeto com método tradicional
const objTraditional = {
    name: 'Traditional',
    sayThis: function() {
        console.log('Traditional this:', this); // 'this' refere-se ao objeto
    }
};


objArrow.sayThis();