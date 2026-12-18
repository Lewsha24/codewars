function castomUseState(initialValue) {
    let value = initialValue;
    const getValue = () => value;
    const setValue = (newValue) => {
        value = newValue;
    };
    return [getValue, setValue];
}

const [getCount, setCount] = castomUseState(7);

setCount(5);
console.log(getCount()); // 5
setCount(getCount() + 5);
console.log(getCount()); // 10