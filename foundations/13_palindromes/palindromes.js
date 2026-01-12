const palindromes = function (str) {
  const cleanedStr = String(str)
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '');
    
    // Inverser la chaîne et comparer
    const reversedStr = cleanedStr
        .split('')
        .reverse()
        .join('');
    
    return cleanedStr === reversedStr;
};

// Do not edit below this line
module.exports = palindromes;
