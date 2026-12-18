let arr = [42, 15, 73, 28, 95, 39, 1, 61, 17, 84, 29, 56, 3, 67, 91, 24, 48, 52, 76, 33];
let count = 0;

function SelectionSort(array) { 
    for (let i = 0; i < array.length; i++) {
        let indexMin = i; 
        for (let j = i+1; j < array.length; j++) {
            if (array[i] < array[indexMin]) {
                indexMin = j;
            }
            count +=1;
        }
        let tmp = array[i];
        array[i] = array[indexMin];
        array[indexMin] = tmp;
    } 
    return array;
}


console.log(SelectionSort(arr))
console.log("count = "+ count)
console.log(arr.length)
