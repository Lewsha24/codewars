// У нас есть число. Нужно найти следующее большее число
// Которое можно составить из возможных чисел 
// Если это число самое большое , вы водим -1
///2345 след число 2354
//   12 ==> 21
//  513 ==> 531
// 2017 ==> 2071


function nextBigger(n){
    // Разбиваем число и делаем из него массив 
    const digits = String(n).split(''); // ['1', '2', '3', '4', '5']

    let pivotIndex = -1;

    for ( let i = digits.length - 2; i >= 0 ; i-- ) {

        if (digits[i] < digits[i + 1]) {
            pivotIndex = i
            break;
        }
    }

    if (pivotIndex === -1) return -1;

    let swap = -1;

    for ( let i = digits.length - 1; i >pivotIndex ; i-- ) {

        if (digits[i] > digits[pivotIndex]) {
            swap = i
            break;
        }
    }

    [digits[pivotIndex], digits[swap]] = [digits[swap], digits[pivotIndex]]

    
    console.log(digits.join(''))
}

console.log(nextBigger(2017))