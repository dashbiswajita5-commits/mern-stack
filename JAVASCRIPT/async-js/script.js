// //asynchronous program-
// console.log("one")
// console.log("two")
// setTimeout(() =>{
//     console.log("hello")
// },5000);//5000 = 5s
// console.log("three")
// console.log("four")
//-------------

//callback function example ->
// function sum(a,b){
//     console.log(a+b)
// }
// //a & b are the parameter
// //here sum is a normal function
// function calc(a,b,sumCallback){ // main / callback function
//     sumCallback(a,b)
// }
// //sumcallback -> a function passed as an argument .inside calc it
// // call the callback function
// calc(1,3,sum)// function passed as an argument -{sum}

// function great(name){
//     console.log("hello"+ name)
// }
// //great() is normal function
// // takes name & print the grittings.
// function user(name, callback){// /main callback function
//     callback(name)
// }
// user("biswajita",great)// callback -> great()

//--------------------------------------------------------
// function getData(dataId, getNextData){
//     setTimeout(() =>{
//         console.log("data",dataId)
//         if(getNextData){
//             getNextData()
//         }
//     },4000); // 4000 ms = 4s
// }
// // callback hell problem
// console.log("getting data-1....")
// getData(1,()=>{
//     console.log("getting data 2...")
//     getData(2,()=>{
//          console.log("getting data 3...")
//          getData(3,()=>{
//            console.log("getting data 4...")
//             getData(4,()=>{
//              console.log("getting data 5...")
//              getData(5)
//             })
//         })
//    })
// })

// promise example
// let promise = new Promise((resolve,reject) =>{
//     setTimeout(() => {
//         console.log("i am a promise")
//         resolve("success")
//        // reject("some network issue ")
//     }, 20000);
// })

// function getData(dataId){
//     return new Promise((resolve,reject) =>{
//         setTimeout(() => {
//             console.log("data",dataId)
//             resolve("sucess")
//             //reject("error")
//         }, 5000);
//     })
// }

// getData(1)
// .then(() =>{
//     return getData(2)
//     .then(() =>{
//         return getData(3)
//         .then(() =>{
//             return getData(4)
//             .then(() =>{
//                 return getData(5)
//             })
//         })
//     })
// })

//  example of .then & .catch methods ->>>>
// const getPromise =() => {
//     return new Promise =((resolve, reject) =>{
//         console.log("i am a promise")
//         resolve("success")
//         //reject("error")
//     })
// }
// let promise = getPromise();

// promise.then((res) =>{
//     console.log("promise fulfilled",res)
// })
// promise.catch((err) => {
//     console.log("promise rejected", err)
// })

// async & await ->>>>>>>>>>>>>>>>>>>>>>>>>>>>

// function API(){
//     return new Promise((resolve ,reject) => {
//         setTimeout(() => {
//             console.log("wheather App")
//             resolve("success")
//             reject("error")
//         }, 6000);
//     })
// }
// solution of callback hell using async & await

function getData(dataId){
    return new Promise((resolve,reject) =>{
        setTimeout(() => {
            console.log("data",dataId)
            resolve("sucess")
            //reject("error")
        }, 5000);
    })
}
async function getAllData(){
    await getData(1);
    await getData(2);
    await getData(3);
}
