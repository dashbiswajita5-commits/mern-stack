//Array ->
//let arr = [23,45,78,90,84,53,32,21,41]
//console.log(arr)//23,45,78,90,84,53,32,21,41
//console.log(arr.length)//9
//console.log(arr[0])//23
//console.log(arr[4])//84
//console.log(arr[6])//32

//loop over an array
//let heros =["iron man","bat man","spyder man"]
//for(let i = 0;i< heros.length;i++){
//    console.log(heros[i])
//}//

//for (let i of heros){
  //  console.log
//}

// array methods :-
//let foodItems = ["burger","pizza","momos","panipuri"]
//console.log(foodItems)
//foodItems.push("dahibara")
//console.log(foodItems)
//foodItems.pop()
//console.log(foodItems)
//foodItems.unshift("poha")
//console.log(foodItems)
//foodItems.shift()
//console.log(foodItems)

//toString()->
//let marks = [34,56,78,90,43]
//console.log(marks)
//let mark =marks.toString()
//console.log(mark)

//concat()->

//let food = ["burger","pizza","momos","panipuri"]
//let heros =["iron man","bat man","spyder man"]
//let marks =[34,56,78,90,43]
//let res = food.concat(heros)
//console.log(res)
//let res1 = [food + heros + marks]
//console.log(res1)

// slice ->

//let arr = [23,45,78,90,54,43,32,21]
//console.log(arr.slice(2,5))//[ 78, 90, 54 ]
//console.log(arr.slice(0,6))//23, 45, 78, 90, 54, 43
//console.log(arr.slice(4,8))//54, 43, 32, 21
//console.log(arr.slice(2))//78, 90, 54, 43, 32, 21
//console.log(arr.slice(-3))//43, 32, 21 
//console.log(arr.slice(4,-2))// 54, 43

//splice ->
//splice (add,remove,replace)
// let months = ["jan","march","april","june"]
//console.log(months)
// months.splice(1,0,"feb")
// console.log(months)
//months.splice(4,0,"may")
//console.log(months)
//months.splice(0,1)
//console.log(months)

//for a given array with marks of students -> [78,90,54,32,98,25,70] find the avg marks of the student.
//let marks = [78,90,54,32,98,25,70]
//let sum =0;
//for(let i = 0;i <marks.length ; i++){
 // sum = sum + marks[i];
//}
//let avg = sum / marks.length
//console.log(`avg marks is:${avg}`);

//[78,90,54,32,98,
//let price = [78,90,54,32,98,25,70]
//for(let i =0;i< price.length;i++){
   // let discount = price[i]*0.10;
    //price[i] = price[i] - discount;
//}
//console.log(price)

// let items = [789,543,590,432,489]
// let i = 0;
// for(let val of items){
//     console.log(`value of index ${i} = ${val}`);
//     let offer = val/10;
//     items[i] = items[i]- offer;
//     console.log(`value offer after = ${items[i]}`);
//     i++

// }

