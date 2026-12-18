const arr = [1, 3, 7, 0, -1, 7, 5, 7];

const removeDuplicates = (array) => {
    const result = [];

    for (let i = 0; i < array.length; i++) {
        let count = 0;
        for (let j = 0; j < array.length; j++) {
            if (array[i] === array[j]) {
                count++;
            }
        }
        if (count === 1) {
            result.push(array[i]);
        }
    }

    return result;
}

console.log(removeDuplicates(arr)); // [1, 3, 0, -1, 5]