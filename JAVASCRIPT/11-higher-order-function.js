// function takes another function as an argument-----------
// function great(name){
//     return "hello"+ name;
// }

// function processUserInput(callback){
//         const name = "payal"
//         console.log(callback(name))
//     }

// processUserInput(great)


////function returning another function(closure + HOF)-----------
// function multiplier(factor){
//     return function(num){
//         return num * factor   ///note:- multiplier return a function ,return function remember "factor",so this is both a closure + HOF. Here multiplier is a HOF because it returns an another function inside it. 
//     }
// }
// const double = multiplier(2)
// console.log(double(5))


////real world example:-(build-in-function)---------------------
const number = [1,2,3,4]
const square = number.map(function(num){
    return num * num ;
})
console.log(square)