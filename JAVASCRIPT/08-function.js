//function countVowels(str){
  //  let count = 0;
    //for(const char of str){
      //  if (
            //char == "a"|| 
            //char =="e"||
            //char =="i"||
            //char =="o"||
            //char =="u"
        //) {
          //  count++;
        //}
    //}
     //console.log(count)

//}
//countVowels("apple")


//function myFunction(){
  //  console.log("today is a good day")
    //console.log("we learn js function")
//}

//myFunction()

//type b parameterized
//function myFunction(a,b){
  //  console.log(a+b)

//}

//myFunction(3000,5000)
//myFunction(400,600)
//myFunction(6,8)
//for each loop
//let arr =[1,2,3,4,5,6,7,8,9]
//arr.forEach(function printVal(val){
  //  console.log(val)
//})

//arr.forEach((val)=>{
  //  console.log(val)
//})

//let arr1 =['goa','pune','delhi','mumbai','up']
//arr1.forEach((val)=>{
  //  console.log(val)

//})
 
//let nums = [4,5,6,7,8,9,3,2]
//let newArr = nums.map((val)=>{
  //  return val*val
//})
//console.log(nums)
//console.log(newArr)

//let arr =[2,3,4,5,6,7,8]
//let evenArr = arr.filter((val)=>{
  //  return val % 2 == 0;
//})
//console.log(arr)
//console.log(evenArr)

// q. we are given array of marks of student. filter out of the 
//marks of student that scored more than 90.

let marks =[89,86,34,91,32,64,92,45]
let newmarks = marks.filter((nit) =>{
    return nit >= 90;
})
console.log(newmarks)