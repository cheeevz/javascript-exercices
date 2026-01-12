const add = function(numberOne, numberTwo) {
  return parseInt(numberOne) + parseInt(numberTwo);
};

const subtract = function(numberOne, numberTwo) {
	  return parseInt(numberOne) - parseInt(numberTwo);

};

const sum = function(numbers) {
	return numbers.reduce((partialSum,a) => partialSum + a, 0)
};

const multiply = function(numbers) {
	return numbers.reduce((a,b) => a * b)
};

const power = function(numberOne, numberTwo) {
	  return parseInt(numberOne) ** parseInt(numberTwo);

};

const factorial = function(number) {
	let res = 1;
    for (let i = 1; i <= number; i++) {
        res *= i;
    }
    return res;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
