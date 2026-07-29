// example-1--------------
//  const arr1 = [1,2,3]
//  const arr2 = [...arr1,4,5,6]
//  console.log(arr2)  //note:- ...arr1 spreads elements -> 1,2,3 then 4,5,6 are added

 //example-2(copy of an array)--------------
//  const original = [1,2,3]
//  const copy = [...original]
//  console.log(original)
//  console.log(copy)

//example-3 (spread in an object)------------
// const user = {
//     name: "payal",
//     age: 25
// }
//  const updateuser = {
//     ...user,
//     city: "bbsr"
//  }
//  console.log(updateuser)


//example-4(override an object)--------------
//  const user = {
//     name: "payal",
//     age: 25
// }
//  const updateuser = {
//     ...user,
//     age: 100,
//     city: "bbsr"
//  }
//  console.log(updateuser)

 //example-5(spread in an function argement)-----------
 function add(a,b,c){
    return a+b+c;
 }
 const nums = [1,2,3]
 console.log(add(...nums))