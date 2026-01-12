const fibonacci = function (n) {
    let number1 = 0;
    let number2 = 1;
    let current = 0;
    if (n < 0) {
        return "OOPS"
    }
    else if (n === 0){
        return 0
    }
    else {
        for (let i = 0; i < n; i++) {
            number1 = number2;
            number2 = current;
            current = number1 + number2;
        }
        return current;
    }
};

// Do not edit below this line
module.exports = fibonacci;
