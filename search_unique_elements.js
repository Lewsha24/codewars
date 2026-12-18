// Search for unique elements in an array and return elements
const arr = [1, 2, 2, 3, 4, 4, 5];

const foreignElements = (array) => {
    const elementCount = [];

    for (let i = 0; i < array.length; i++) {
        const element = array[i];
        let count = 0
        for (let j = 0; j < array.length; j++) {
            if (element === array[j]) {
                count++
            }
        }
         if (count === 1){
                elementCount.push(element)
            }

    }

    console.log(elementCount);
}

foreignElements(arr) // [1, 3, 5]