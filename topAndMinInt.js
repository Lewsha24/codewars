const searchMinMaxInt = (arr) => {

    let result = [];
    arr.sort()
    let minInt = arr[0];
    let maxInt = arr.at(-1);

    return result[minInt, maxInt];
}


console.log(searchMinMaxInt([1,2,3,4,5,67,8,9,4,4,1,5,7,]))