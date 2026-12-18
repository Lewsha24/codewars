const array = [1,4,5,8,6,11,2,6,8,4,6,8]
let count = 0;
function linearSearch(array, item) {
    for(let i = 0 ;i < array.length;i++) {
        count += i
        if (array[i] === item) {
            return i
        }
    }
    return null;
}


console.log(linearSearch(array, 11))
console.log("count = "+ count)