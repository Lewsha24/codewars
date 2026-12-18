const funRev = (num) => {

    const result = [];
    const intArr = String(num).split('')

    for (let i = intArr.length - 1; i >= 0; i--) {
        result.push(intArr[i])
    }

    return result.join('');
}


console.log(funRev(12356))