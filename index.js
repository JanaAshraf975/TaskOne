//1. Convert the string "123" to a number and add 7. 
let str="123";
result=Number(str)+7;
console.log(result);

//2. Check if the given variable is falsy and return "Invalid" if it is  Input Example: 0 .

let variable=0;
if(!variable){
    console.log("Invalid");
}




//3.Use for loop to print all numbers between 1 and 10, skipping even numbers using continue.

for (let i=1; i<=10; i++){
    if(i%2==0){
        continue;
    }
    console.log(i);
}

//4. Create an array of numbers and return only the even numbers using filter method. Input Example: [1, 2, 3, 4, 5] .

let arr=[1, 2, 3, 4, 5];
let evenNumbers=arr.filter(num => num%2==0);
console.log(evenNumbers);

//5. Use the spread operator to merge two arrays, then return the merged array.  Input Example: [1, 2, 3], [4, 5, 6] 
let array1=[1, 2, 3];
let array2=[4, 5, 6];
let merged_array=[...array1, ...array2];
console.log(merged_array);


//6. Use a switch statement to return the day of the week given a number (1 = Sunday …., 7 = Saturday). Input Example: 2

switch(2){
    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
        console.log("Tuesday");
        break;
    case 4:
        console.log("Wednesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;      
    case 7:
        console.log("Saturday");
        break;
    default:
        console.log("Invalid input");
}



//7. Create an array of strings and return their lengths using map method Input: ["a", "ab", "abc"] 
let array=["a", "ab", "abc"];
let lengths=array.map(str=>str.length);
console.log(lengths);



//8. Write a function that checks if a number is divisible by 3 and 5.Input Example: 15 
const check=function(a){
    if(a%3==0 && a%5==0){
        return "Divisible by 3 and 5";
    }
    else{
        return "Not divisible by 3 and 5";
    }
}
console.log(check(15));



//9. Write a function using arrow syntax to return the square of a number  Input Example: 5 
 const square=(num)=>{
    return num**2;
}
console.log(square(5));

//10.Write a function that destructures an object to extract values and returns a formatted string.Input Example: const person = {name: 'John', age: 25}
const person = {name: 'John', age: 25}
function formatString({name, age}){
    return `Name: ${name}, Age: ${age}`;
}
console.log(formatString(person));
//11.Write a function that accepts multiple parameters (two or more) and returns their sum.Input Example: 1, 2, 3, 4, 5
let numbers=[1, 2, 3, 4, 5];  
const sum=numbers.reduce((a,value)=>{
    return a+value;
},0);   
console.log(sum);       


//12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message.


//13. Write a function to find the largest number in an array.Input Example: [1, 3, 7, 2, 4]
let arr2=[1, 3, 7, 2, 4];
function findLargest(arr){
    let largest=arr[0];
    for(let i=0; i<arr.length; i++){
        if(arr[i]>largest){
            largest=arr[i];
        }
    }
    return largest;
}
console.log(findLargest(arr2));

//14. Write a function that takes an object and returns an array containing only its keys.Input Example: name: "John", age: 30}
 let person2={name: "John", age: 30};
function keysOfobject({name,ages}){
    return Object.keys({name,ages});
 }
console.log(keysOfobject(person2));

//15. Write a function that splits a string into an array of words based on spaces. Input: "The quick brown fox"
function splitString(str){
    return str.split(" ");
}
console.log(splitString("The quick brown fox"));
