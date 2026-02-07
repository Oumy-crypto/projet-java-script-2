//Fonctions de manipulation de chaînes de caractères
//Inverser une chaîne
function reversestring (string) {
return string.split('').reverse().join('')
}

// Compter les caractères
function countcaracters (string) {
return chaine.lenght;
}

// Mettre en majuscule la première lettre de chaque mot
function capitalizewords(sentence) {
    return sentence.split('').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('')
}


//Fonctions de tableau
// Trouver le max et le min
function findmax (val) {
    return math.max(...val)
}

function findmin (val) {
    return math.min(...val)
}



// Somme du tableau
function sumarray (arr) { 
return tab.reduce((acc, arr) => acc + arr, 0)
}

// Filtrer un tableau (exemple : garde les nombres pairs)
function filterarray (arr, condition) { 
return arr.filter(condition)
}




//Fonctions mathématiques
// Factorielle

function factorial(n) {
    if (n === 0 || n === 1) {
    return 1
}
    let result = 1;
    for (let i = 2; i <= n; i++) {
    result *= i;
}
    return result;
}

// Vérification nombre premier
function isprime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

// Suite de Fibonacci

function generatefibonacci(n) {
    let fibonacci = [0, 1];
    for (let i = 2; i < n; i++) {
    fibonacci.push(fibonacci[i - 1] + fibonacci[i - 2]);
    }
    return fibonacci;
}