const repeatString = function(word, times) {
    let wordFinal ="";
    if (times < 0) {
        return "ERROR";
    }
    for (let i=0; i < times;i++){
        wordFinal += word;
    }
    return wordFinal;
};

// Do not edit below this line
module.exports = repeatString;
