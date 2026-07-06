let newBtn = document.querySelector("#mode")
let currMode = "light"//initial state
//let modes = [Pink,blue,red,yellow,purple]

newBtn.addEventListener("click",() => {
    if (currMode === "light"){
        currMode = "dark";
        document.querySelector("body").style.backgroundColor = "black"
    } else {
         currMode = "light";
         document.querySelector("body").style.backgroundColor = "white"
    }
    console.log(currMode)
})