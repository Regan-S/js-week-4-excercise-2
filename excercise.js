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


// TODO: Create a function called ‘factorial’ that takes in a number as a parameter. The function will print the factorial of the entered number, e.g. factorial(4) ->4*3*2*1 //output 24
function factorial(n) {
  let result = 1;

  for (let i = n; i >= 1; i--) {
    result *= i;
  }

  console.log(result);
}

factorial(4);


// TODO: Create a function called funkyMath . If this function is calledwith2arguments the function will subtract the first from the second. If the functionis calledwith 3 arguments it will add all 3 numbers together. If the function is calledwith4arguments it will add together argument 1 and 2 , 3 and 4 separately. Thendividethem accordingly, eg funkyMath(8,2,3,5) -> 8+2 divided by 3+5 -> 10/8 //output 1,25
function funkyMath(...args) {
  if (args.length === 2) {
    const [first, second] = args;
    return second - first;
  }

  if (args.length === 3) {
    const [first, second, third] = args;
    return first + second + third;
  }

  if (args.length === 4) {
    const [first, second, third, fourth] = args;
    const sumOneAndTwo = first + second;
    const sumThreeAndFour = third + fourth;
    return sumOneAndTwo / sumThreeAndFour;
  }

  return "Please pass 2, 3, or 4 arguments.";
}

// Test cases
console.log(funkyMath(2, 10));
console.log(funkyMath(1, 2, 3));
console.log(funkyMath(8, 2, 3, 5));



// TODO: Create a loop that will remove all the odd numbers fromthe array andaddthem to a new array. Use the current array [1, 2 , 33, 45, 6,44]. Bonus: Make sure to arrange them from smallest to biggest.()
const numbers = [1, 2, 33, 45, 6, 44];
const oddNumbers = [];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 !== 0) {
    oddNumbers.push(numbers[i]);
  }
}


oddNumbers.sort((a, b) => a - b);

console.log(oddNumbers);


// TODO: Create an object called ‘me’ with properties of first name, last name, age, favourite colour, dream car
const me = {
  firstName: "Regan",
  lastName: "Steenberg",
  age: "24",
  favouriteColour: "Blue",
  dreamCar: "Porsche 911 turbo s"
};


// TODO: Create and add a new property and value of ‘favourite food’ to the object
me.favouriteFood = "Mac and Cheese";


// TODO: . Now delete the age property from the object.
delete me.age;

console.log(me);