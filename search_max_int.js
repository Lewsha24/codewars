//Search max int in array
const arr = [1, 3, 7, 0, -1, 7, 5, 7];

const searchMaxInt = (array) => {
    const result = [];

    for (let i = 0; i < array.length; i++) {
        let count = 0;
        for (let j = 1; j < array.length; j++) {
            if (array[i] > array[j]) {
                count = array[i];
            }
            
        }
        if (i == array.length - 1) {
            result.push(count);
        }
    }

    console.log(result)
}


console.log(searchMaxInt(arr)); // 7