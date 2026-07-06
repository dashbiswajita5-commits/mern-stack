let newBtn = document.querySelector("#mode");

let currMode = "pink";

newBtn.addEventListener("click", () => {

    if (currMode == "pink") {
        currMode = "blue";
        document.body.style.backgroundColor = "blue";
    }
    else if (currMode == "blue") {
        currMode = "red";
        document.body.style.backgroundColor = "red";
    }
    else if (currMode == "red") {
        currMode = "yellow";
        document.body.style.backgroundColor = "yellow";
    }
    else if (currMode == "yellow") {
        currMode = "purple";
        document.body.style.backgroundColor = "purple";}
    else {
        currMode = "pink";
        document.body.style.backgroundColor = "white";
    }

   
});