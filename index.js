// Вопрос 1. Чем отличаются var, let и const?


function  a () {
    let x = 1;
}
// console.log(x); // ReferenceError: x is not defined

function  b () {
    var x = 2;
    var x = 3;
}
console.log(); // 1

if (true) {
    var a = 1;
    let b = 2;
}

console.log(a); // 1

// Замыкание

function outer() {
    let count = 0; // Локальная переменная внешней функции

    return function inner() {
        count++; // Доступ к переменной внешней функции
        return count;
    };
}

console.log(outer())