// 1st Solution
function reverseString(str) {
    let reverseString = ''

    for(let i = str.length - 1; i >= 0; i--) {
        reverseString += str[i];
    }
    return reverseString;
}

console.log(reverseString("abcd"))

// 2nd Solution
function isPalindrome(str) {
    let leftIndex = 0;
    let rightIndex = str.length - 1;

    while (leftIndex < rightIndex) {
        if (str[leftIndex] !== str[rightIndex]) return false;
        leftIndex++;
        rightIndex--;
    }

    return true;
}
console.log(isPalindrome("racecar"));