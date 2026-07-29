// function outer(){
//     let outerVar = "i am in the outer scope"
    
//     function inner(){
//         console.log(outerVar)
//     }
//     return inner;
// }
// const closure = outer()
// closure()
// closure()




// function counter(){
//     let count = 0;
     
//     return function(){      ////inner function remember count even after counter() is finished/done)f
//         count++;
//         console.log(count);
//     }
// }
// const increment = counter();
// increment()
// increment()
// increment()



// function great(name){
//     return function(){
//         console.log("hello" + name)
//     }
// }
// const greatRakesh = great("Rakesh")
// greatRakesh()


// function createCounter(){
//     let count = 0;   
//      return function getCount(){
           
//         return function increment(){
//             count++;
//             console.log(count);

//          }
//      }
// }
// const closure = createCounter()
// closure()
// closure()


// function createMessage(msg){
//     return function(){
//         console.log(msg)
//     }
// }
// const getMessage = createMessage("finally, i completed my task.")
// getMessage()


// function add(a){
//     function newValue(){
//         let b = 9;
//         console.log(a+b)
//     }
//     return newValue;
// }
// const getSum = add(8)
// getSum()

function add(a){
    function newValue(b){
        return a+b ;
    }
    return newValue;
}
console.log(add(8)(9))