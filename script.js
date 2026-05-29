function multiply(num1, num2, num3) {
    if (num1 === num2 || num1 === num3 || num2 === num3) {
        return "Numbers must not be the same";
    }

    return num1 * num2 * num3;
}


const convertToSeconds = function(minutes) {
    return minutes * 60;
};



function fahrenheitToCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5 / 9;
}


function reverseString(str) {
    return str.split("").reverse().join("");
}


function countVowels(str) {
    let count = 0;
    let vowels = "aeiouAEIOU";

    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++;
        }
    }

    return count;
}


function isPrime(number) {
    if (number <= 1) {
        return false;
    }

    for (let i = 2; i < number; i++) {
        if (number % i === 0) {
            return false;
        }
    }

    return true;
}


console.log("Multiply:", multiply(2, 3, 4));

console.log("Seconds:", convertToSeconds(5));

console.log("Celsius:", fahrenheitToCelsius(98));

console.log("Reverse String:", reverseString("Javascript"));

console.log("Vowel Count:", countVowels("Javascript"));

console.log("Prime Test 1:", isPrime(2));
console.log("Prime Test 2:", isPrime(7));
console.log("Prime Test 3:", isPrime(10));
console.log("Prime Test 4:", isPrime(15));