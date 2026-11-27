// TODO: Create a function called sum. The function will take in a parameter andcalculate all the numbers from 0 -> the parameter. You must check if the parameterisan integer first before any calculation is made. If the parameter is not a number, return a message stating, “The value passed is not a number”. You are NOT allowedtouse methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)). Makesureto test your code effectively.

function sum(num){
    if (typeof num !== "number" || isNaN(num) || num % 1 !== 0) {
        return "the value passed is not a number";
    }
    let total = 0
    
    if (num >= 0) {
        for (let i=0; i <= num; i++) {
            total += i;
        }
    }else{
        for (let i=0; i >= num; i--) {
            total += i;
        }
    }
    return total;
}


console.log(sum(5))
console.log(sum(0))
console.log(sum(-3))
console.log(sum(4.2))
console.log(sum("5"))
console.log(sum(NaN))