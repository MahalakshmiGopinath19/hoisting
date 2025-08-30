//1.
var Name = "mahalakshmi";
console.log(Name);//mahalakshmi

//2.
console.log(Name);
var Name = "mahalakshmi";//undefined
let Name = "mahalakshmi";//reference error

//3.
console.log(Name);
const Name = "mahalakshmi";//reference error

//4.
const person1 = "name";
console.log(person);
//person1 = "age";
console.log(person);//type error because of const keyword.

//5.
let person = "name";
console.log(person);//name
person = "age";
console.log(person);//age

//6.
//local scope (or) block scope
function practice(){
    var quote = "practice makes man perfect";
    console.log(quote);
}
practice();//practice makes man perfect
console.log(quote);//reference error
console.log(practice);//[Function: practice]

//7.
//global scope 
var quote = "Thoughts makes Things";
function practice(){
    var practicing = "global scope";
    console.log(practicing);
    console.log(quote);
}
practice();//global scope,Thoughts makes Things
console.log(practicing);//reference error - the practicing(identifier) is inside the block..
console.log(quote);//Thoughts makes Things

//8.
//hoisting in function(function decalarations are fully hoisted)
hoisting_In_Function();//Its an example
function hoisting_In_Function(){
    var sample = "Its an example";
    console.log(sample);
}
hoisting_In_Function();//Its an example

//9.
//hoisting in function expressions(function expressions declarations are not fully hoisted);
hoisting_In_Function();//reference error
let hoisting_In_Function = function(){
    sample = "Its also an example";
    console.log(sample);
}
console.log(hoisting_In_Function);//[Function: hoisting_In_Function]
hoisting_In_Function();//Its also an example
