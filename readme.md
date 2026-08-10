syllabus of your traning :-

1. HTML(structuring the website)
2. CSS(styling the web pages)
 - Bootistrap(light weight framework)
 - Tailwind(light weight framework)
 3. Javascript (Building logic/function)
 - React JS (library of JS)
 - Next JS (framework of react JS)

 Backend part-->

 4. Node JS
 -Express JS (framework)
 5. MongoDB
 - Mongoose(framework)

 API integration & Security->

 6. restful API integration
 7. Authentication & Authorization

 Artificial intelligence ->

 8. Basic LLM's model (large language model)
 9. promt Engineering
 10. ChatGPT/OpenAI/Gemini etc..
 11. AI chatbot

 Deployment & Devops part-->

 12. Hosting in vercel , render like cloud platform
 13. use Docker / AWS for deployment & pipeline

 Capstone project -->

 14. build end-to-end MERN stack project
 15. AI integration with MERN

 HTML :-

 - it stand for hyper text markup language .
 - it is used for structuing the website.
 - html is a markup language because HTML contains the skeleton
 structure of a web page also it builds on tags so that why we tell them HTML is a markup language.

 - all the HTML written through some tag lines.
 - the main element/ tag of HTML is <html>.

 Head :-

 - in head  tag we have some tag like <title> & some meta elements.
 - <title> tag contain our website title in the title bar.
 - meta elements help us to create responsive withb screen size.
 - we also attched some external style sheet link in that head tag.

 Body:-

 - body contain all the page structure of a web page.
 - we can design & development all the things in that body part.

 Heading:-

 - heading is a major element in our HTML page.
 - there are 6 types of header are there (h1-h6)
 - <h1> is the bigger heading & <h6> is the smaller heading.

  paragraph:-

  - paragraph play a major role to describe our data or information briefly.
  - it is denoted by a element <p>.

  Break :-
   - it is used to break the line & creating a new line.
   - it is denoted by <br>.
   - it is single tag.

   Horizontal :-
   
   - it is uesd to creating a horizontal line.
   - it is denoted as <hr>.
   - it is also a single tag.

   Image Tag:-

   - when we put a image in our website we just need a <img> tag for put our image.
   - <img> also is a single tag.
   - in that <img> tag we have some elements to configure our image in a right direction so we need some attributes.
   - attributes means it's an behaviour of an HTML element.
   - in <img> tag we have some attributes like,
     -> src(image source)
     -> ait(alternate of the image,we can put image name)
     -> height(image height)
     -> width(image width)

Anchor tag:-

- it is used to attched some outside links in our web pages.
- this tag contain 2 attributes --> href & target
- HREF --> hyper reference -> reference a point or page to another page.
- Targer --> it means how we can open that link 
  ->_self -> it open that link in our own website itself
  ->_blank -> it will open that link by creating a new tab
- anchor tag denoted by <a>.

HTML formatting:-

- to format our text in a proper way.
- there are 10 types of formatting are present.

1. <b> -> bold the text
2. <i> ->italic the text
3. <em> -> emphasized the text
4. <small> -> smaller the text
5. <ins> -> inserted the text
6. <del> -> deleted the text
7. <mark> -> marked the text
8. <strong> -> stronger the text
9. <sup> -> superscript the text
10. <sub> -> subscript the text

HTML table :-
- As we draw a normal table to maintain our data so html also provide a table like structure.
- <table> is the main tag of html table.
- inside html table we have
- <tr> -> table row
- <td> -> table data
- <th> -> table heading

ex:-
sl. no.  name     salary
1        biswa    23000
2        riti     54000
3        mamuni   67000
4        dash     43000

HTML LIST:-

- As our day to day life, when we store some data inside a proper format that we called our list of data.
- HTML also providea list to store some data inside it.
- in HTML there are 2 types list are there...

1. Unodered list:->
- when we store that data in a un-organized form that called our unordered list.
- it is denoted by <ul>.
- inside <ul> tag we have <li> tag.(<li> -> list item)

2. Ordered list ->

- when we store that data in a organized form that called ordered list.
- it is denoted by <ol>.
- inside <ol> tag we have <li> tag.(<li> -> list item)

ex:-
- my fav. skills are ->(UL)
- HTML
- CSS
- JS

- my fav. hobbies are -> (OL)
1. read newspaper
2. do coding
3. practicing

Block level element & inline element in HTML :-
 
 Block level element ->
 - a block level element always starts with a new line, and the browser automatically add some space before & after the element.
 - a block level element always takes up the full width available.
 
 ex. <div>,<p>,<main>,<form>,<secttion> etc...
 inline element ->

 - An inline element does not starts on a new line.
 - An inline element only takes up as much width as necessary.

 ez. <span>,<label>,<button>,<sup>,<sub>,<br> etc...

 Form in html :-

 - An HTML form is uesd to collect some user input for the data storage purpose.
 - <form> tag is the main tag of HTML form.
 - inside <form> tag we have level & input tag for take user input.
- there are some input tags like ->

1. <input type="text">
2. <input type="button">
3. <input type="checkbox">
4. <input type="color">
5. <input type="date">
6. <input type="email">
7. <input type="file">
8. <input type="hidden">
9. <input type="image">
10. <input type="month">
11. <input type="number">
12. <input type="password">
13. <input type="radio">
14. <input type="range">
15. <input type="search">
16. <input type="submit">
17. <input type="time">
18. <input type="url">
19. <input type="week">
20. <input type="tel">


semantic tag in html :-
- writting semantic markup means understanding the hierarchy of your content and how both are mechanism will work on a web browser.

- most common semantic tags are...
 - heaader
 - main
 - nav
 - section
 - article
 - aside
 - footer  etc..



CSS  :-
- css - cascadding style sheet.
- basically css works for the designing & styling our web pages.
- css is not a programming language,it's a styling language..
-syntax :-

selector{
  properties: value
}
ex.
h1{
  color: red
}
- in the above example h1 is the selector, color is the properties & red is the value of thatproperties.
- there are 3 types of css are present.like..

1. inline CSS:-
- we used inline css inside the tag name.
- inline css ave highest priotity by compare with other types of css.
- we can put our styling by creating a "style" attribute inside the tags.

2. internal CSS:-
- we used internal css inside <head> tag ,by creating a <style> tag inside it.
- internal css used many cases for small codebase.

3. external CSS :-
- we used external css by creating a separate css file and link that file in our html page.
- we can lik the external css file by <link> tag.
- it is most popular used because everyone wanta to see the  clean code so all files have to be separated.


Selector in css:-

- we used css selector for selecting an html element for the shake of designing.

- there are basically 5 types of selectors..
1. ID Selector

- id selector is a type of selector that used for unique design.
- it is denoted by "#".

2. class Selector
- class selector is a type of selector that used for unique design.
- it is denoted by ".".

3. group selector:-
- group selector is a type of selector that used for design more than one element by creating a group.

4. universal Selector:-
- it is a type of selector that used for design whole HTML element in a single design.
- it is denoted by "*".

4. Element Selector:-
- it is a type of selector that used for design single element separatelly.

pratice task:-

1. create a simple div with an id "box" . add some text content inside the div. set it's background color to "blue".
2. create 3 heading with h1,h2, &h3.give thrm all a class "heading" & set color of heading to "red".

properties in css:-
1. colocr : red/blue/green etc...
2. background-color : red/blue/green etc...
3. text-align : left/right/center
4. text-decoration :underline/overline/line-through
5. font-weight : normal/bold/bolder/100/300/900 rtc..
6. font-family : italic/cursive/monospace etc...
7. line-height : 1/2/4/5 etc...
8. text-transform : uppercase/lowercase/capitalize 
etc...

Box model in css:-

- box model is used for properly placed the element in the right direction.
- it majors all the size of that particular element and placed them.
- there are 5 types of box model are thare...
1. height
2. width
3. padding(left,right,top,buttom)
4. margin(left,right,top,buttom)
5. border(boder-radius)

Display properties in css:-

- we used display property to showcase our element in a proper form to display.
- there are 4 types for display property like...

1. display-inline -> takes only the space required by the element
2. display-block -> takes full space available in width.
3. display-inline-block ->similar to display inline but differnce is that when we apply padding over here.
4. display-none -> to remove element from the document flow.(none-nothing)

Flex-Box in CSS:-

- We can use flex-box to create one dimentional designn in asingle page.
- flex-box have some properties like..

1. display:flex;
2. flex-direction: row/row-reverse/column/column-reverse
3. justify-content: center/space-between/space-evenly/space-around'
4. align-item : center/top/buttom
5. flex-wrap: wrap/no-wrap

Grid-layout in CSS :-
- css grid layout is a two dimentional layout system for the web.
- a grid is a collection of horizental & vertical lines creating a pattern againt which we can line up our design element.
- some imp. properties of grid-layout..
1. display : grid;
2. grid-template-column:repeat(4,1fr)/ 100 200 300;
3. grid-gap:20px/30px etc..
4. grid-auto-rows:100px/200px etc...


CSS units :-
- basically there are multiple units in css but we will discuss some im. units.
1. px (pixel) - fixed 
2. % (percentage)- percentage fully depends upon their parent element
ex.
rakesh-100 -> 20% ->20
bikas-1000 -> 20% ->200
3. vh(viewport height) & vw (viewport width)
4. vmax (viewport maximum) --> if the screen size can be squized to a phone screen so our content can be small so it break that and create a new line content.

css - animation(scale,skew,rotate,etc..)& keyframes position property.

position property in css :-
- the position property specify the type of positioning method used for an element.
- there are 5 types of position property are there ...

1. static - default value, not change their position.
2. relative - the element is positioned relative to it's normal position.
3. absolute - the element is positioned relative to it's ancestors.
4. fixed - the element is positioned relative to the browser window.
5. sticky - the element is positioned based on the user scroll position.

Animation in css :-
Animation(transition) :- to change the state of an object
- transition enables you to define the transition between two states of an element.
- some important transition properties are..
1. transition-property: properly you want to transition (font-size,color,bg color)
2. transition-duration : 2s/3s/4s etc..
3. transition-timing-fuction:ease-in/ease-out/ease-in-out/linear/steps(4) etc...
4. transition-delay : 2s/3s/4s etc..
- transition shorthand (property names/duration/timing-function/delay)
  transition: font-size 2s ease-in 5s;

Animation(transform):-
- it is used to apply  2D & 3D transformation to an element.
1. transform(rotate) ->
  - transform:rotate(45deg/90deg etc..)
  - rotate:45deg;
  - rotateX: 45deg;
  - rotateY: 45deg;
  - rotateZ: 45deg;
  
2. transform (Scale)->
 - transform:scale(2/3 etc..)
 - transform:scale(1,2)
 - transform:scaleX(0.5)
 - transform:scale(Y0.5)

3. transform(Skew) ->
 - transform: skew(45deg);
 - transform: skewX(45deg);
 - transform: skewY(45deg);
 - transform: skewZ(45deg);

Animation (keyframe) ->
- it is a special css rule that define the different stages of an animation over the time.
@keyframe spinScale{
  0%{
    transform: rotate(0deg) scale(1);
  }
  50%{
    transform:rotate(180deg) scale(1.5);
  }
  100%{
    transform: rotate(360deg) scale(2);
  }
}
 
in keyframen the properties are->
- animation-duration
- animation-timing-function
- animation-delay
- animation-iteration count
- animation-direction

Note -> @keyframe is the heart of css animation.

Javascript :-

- javascript is used for building logics of a web page.
- it is a high level programming language , used in both clint side(fronted) as well as server side(backend).
- it comes from echama script so we see the latest version of javascript in terms of echama script.
- the latest version of javascript is ES16.
- Node js is the runtime environment of javascript.
 
variable in javascript :-

- variable is a container to store some digital data inside it.
- in js there are 3 variable are there...
1. var:-
- var is a type of variable which is uesd to changing the variable in later stage.
- var is used in older browser so now in these days we will don't use the most of the cases.
2. let :-
- let is a type of variable which is also used for changing the variable value in later stage.
- let is a block scope/function scope so we have been used let most of the cases.
3. const - constant:-

rules for creating the variable name:-
- variable names are case sensative "a" & "A" is different.
- only letter,digits,underscore & special character is allowed.(do't keep white space here)
- only letter underscore or special character ($,_) should be the 1st char only.
- reserved words cannot be a variable name.
ex. for ,while,var,let,console

Datatype in javascript :-
- datatype is an attribute associated with a piece of data that tells a computer system how to interprit it's value.
- in datatype we used "typeof" operator to know, what type of data it is.
- mainly in js there are 2 types of datatypes are there..
1. primitive datatype:-

- in js there are 7 types of pdatatype are there..
1. number - no are the type of datatype those it contain some numerical value.
2. boolean - we got boolean value like true/false.
3. undefined - the data is not define
4. null - nothing
5. bigInt - big integer value
6. string - sequence of characters
7. symbol - in symbol we got one symbol of more than one value.


2. reference / non-primitive datatype:-
-reference datatype are the type of datatype which can hold multiple element in single frame.
- there are 3 types of non primitive
1. array:-

- array is a collection of similar type of data stored in contigious memory location.
- array index starts from "0".

ex. let arr =[34,36,25]
2. object:-
- object is a reference datatype where we can store mo re than one element in a single frame.
- mainly objects are working on (key:value) pair.
ex.
let hari = {
  "name" : "hari babu"
  "phone-no" : "9040306423"
  "address" : "bhubaneswar" 
  "carrier" : "good"
}
- in the above example left hand side are the "keys" , right hand sides are the "values" of that keys & hari is our object name.

3. function:-
- function is a block code that perform specific task.
- function reduce our code complexity,time & space complexity.
- syntax :-
function creation ->

function my_schedule(){
  console.log("i wake up at 5 am")
  console.log("them take a good shower")
  console.log("eat breakfast with cup of tea")
}
function calling-
my_schedule()
my_schedule()

operator in js:-
- operator are key features to do some task or operate some task.
- ex-A+B
- in the above example A & B are the operand & "+" sign is our operator.
- in javascript , there are 5 types of operator are there...

1. Arithmatic ->(+,-,*,/,%,**)
2. assignment ->(=,+=,-=,/=,%=,**=)
3. comparision ->(==,!==,==,<,>,<=,>=)
4. logical ->logical AND (&&),logical OR(||),logical NOT(!)
5. unary ->increment(++),decrement(--)

conditional statement:-

- to implement some condition in the code.
- there are 3 types of conditional statement are there...

1. if-condition:-
- if condition is true then statement is true.
- syntax:-
if(cond){
  statement
}
2. if-else condition:-
- if condition is true then statement is true otherwise false.
- syntax
if(cond){
  statement
} else{
  statement
}
3. if-elif condition:-
it's check the condition multiple times , where the cond is true,it returns the statement.
- syntax
if(cond){
  statement
} else if(cond){
  statement
}else if(cond){
  statement
}else{
  statement
}

write a code with give grades to student according to their score...

1. 90-100(A)
2. 80-89(B)
3. 70-79(C)
4. 60-69(D)
5. 50-59(E)
6. 0-49(F-FAIL)

loops in javascript :-
- loops are used yo execute a piece of code again and again.
-  there are 5 types of loops..
1. for loop-->
- syntax:-
for(initialization;cond;updation){
  statement
}
ex. we want to print "javascript" 5 times..
for(let i =1;i<=5>;i++){
  console.log("javascript")
}
working ->
i = 1 -> javascript
i = 2 -> javascript
i = 3 -> javascript
i = 4 -> javascript
i = 5 -> javascript

2. while loop ->
- syntax:-
initializatio;
while(condition){
  statement;
  updatation
}

3. do-while loop:-
- syntax:-
initialization;
do{
  statement;
  updatation
}while(condition)

4. for-in loop -> it iterates on string & array.
5. for-of loop -> it iterates on objects.



string in javascript:-
- basically string is a sequence of character used to represent text .
- create a string length -> let str = "web bocket".
- we calculate the string index -> str.length property.
- we calculate string index -> str[0],str[1] etc..

string literals & interpoation ->
string literals :-
- it's a way to have embedded expression in string.
- it's denoted by symbol.

string interpolation :-
- to create string by doing substitution of placeholder.
- ex. -> string text ${expression} string text.

escape symbol in string :-  
1. \n -> new line
2. \t -> new tab

string methods:-
1. str.toUpperCase()
2. str.toLowerCase()
3. str.trim()
4. str.slice(start, (end-1))
5. str1.conact(str2)
6. str.replace(oldVal, newVal)
7. str.replaceALL(oldVal, newval)
8. str.CharAt(idx)


Array in javascript :-
- array is a collection of items.
- ex. let arr = ["iron man","bat man","spyder man"]
- array index starts from "0".
- indexing of array -> arr[0], arr[1] etc...

looping over an array ->
- loop -> iteration
- syntax -> 
for (let i=0; i< arr.length();i++){
  statement
}

methods of array:-
1. push()-> add an element to end of an array
2. pop()-> remove from the end of an array
3. toString()->convert array to string
4. concat()->add to or more array / join multiple array
5. unshift()-> add an element to the start of an array
6. shift() -> remove an element to the start of an array
7. slice()-> return a piece of the array
8. splice()->change original array (add, remove, replace)

pratice question ->
1. for a given array with marks of students -> [78,90,54,32,98,25,70] find the avg marks of the student.
2. for a given array with price of 5 items -> [789,543,590,432,489].
all items have an offer of 10 % off of them. change the array to store final price after applying offer.


Function in javascript :-

- it is a block of code thst perform specific task, can be invoke or called whenever we need.
- ex. (in-build function)
 
 1. console.log("hello")-> in this code .log() is a function
 2. "abc".toUpperCase() -> in this code .toUpperCase() is a function
 3. [1,2,3].push(4) -> in this code .push() is a function

 - there are 2 types of function in javascript in javascript.
 1. Normal function -> 

 -> type A function
//function creation ->
function fuction_name(){
  // do some task
}
// function calling ->
function_Name()


-> type B fun ->
//function creation
function fuction_name(parameter_1,parameter_2){
  // do some task
}
//function calling ->
function_name(arg_1,arg_2)


2. Arrow function ->
- it is a compact way of writting a function.
- it uses map() function to retrive the backend data, filter() function for filters our data etc..
//function creation ->
const function_Name = (param_1,param_2) =>{
  // to do some task

}
// function calling ->
function_Name(arg_1, arg_2)

normal function ->
function sum(a,b){
  return a+b;
  }
sum(2,3)

arrow function ->
const sum = (a,b) =>{
  return a+b;
  }
sum(2,3)

pratice question :-
1. create a function using the "function" keyword that takes a string as an argument & return the number of vowels in that string.


Map Method/function in js:-

- create a new array with result of some operatin. the value it's callback return RE USED TO FORM A NEW ARRAY .Normally we create a new array by calling the function in every array element.
- map doesn't change the original  array.
- it doesn't execute the function for empty array.
- syntax:-

  arr.map(callbackFunction (value,index,array))

 Filter method/fuinction in js:-

  - create a new array of element that gives true for a condition/filterization.
  - ex. all even array in the given digits.

  let newArr= arr.filter((val) => {
    return val % 2 === 0;
  })

  For Each loop in array :-

- arr.forEach(callbackFunction)
- callbackfunction -> it is a function to execute for each element in the array.
- callbackfunction is a function that passed as an argument of another function.

Advance JS :-
1. DOM
2. Event & Event handling
3. Sync & Async code (promise , .then,.catch,async & await)
4. API handling

DOM in javascript :-
- DOM stands for document object model.
- when a web page is loaded, the browser create a document object model of that page.
- the HTML dom model is constructed as a tree like structure.

windows -> document -> HTML -> Head -> meta tags & title 
                            -> body -> h1,h2,img etc...

why we used DOM in javascript :-
- javascript can change all the HTML element in the page.
- javascript can create , delete or edit any HTML page directly through DOM.
- javascript can aslo access CSS styling directly.

window object :-
- the window object represent an open window in a browser.
- it is a broswer object & it automatically create by browser.
- it is also a global object with lots of properties & methods.

DOM manipulation :-
1. selecting with ID -> document.getElementByid("myID")
2. selecting with class ->document.getElementsByClassName("myClass")
3. selecting with tags -> document.getElementsByTagName("p")
4. Query Selector ->
  - document.querySelector("id/class/tag")
  - document.querySelectorAll("id/class/tag)
5. Attributes ->
  - getAttribute(attr) -> to get the attribute value
  - setAttribute(attr, value) -> to set the attribute value
6. Insert element ->
  - node.append (ele) -> adds at the end of the node(inside)
  - node.prepend(ele) -> add at the start of the node(inside)
  - node.after(ele) -> adds after the node (outside)
  - node.before(ele) -> adds before the node(outside)
7. Delete element ->
 - node.remove(ele) -> remove the node

Event in javascript:-
- the change  in the state of an object is known as event .
- some famouse events are...
1. Mouse events (click,dbClick)
2. keyboard event(keypress,keyUp,keyDown)
3. form event(submit)
4. print event..

Event handling:-
- syntax :-
node.event = () => {
  //handle here
}

Event Object :-
- it is a special object that has details about the event.
- all event handler have access to the event objects properties & methods
- syntax :-
node.event = () => {
  //handle here
}
- in methods you can get -> e.target,e.type etc...

pratice task:-
- create a toggle button that changes the screen to dark mode when clicked & light mode when clicked again.


Synchronous :-
- it means the code runs in a particular sequence of instruction give in the program.
- Each instruction waits for the privious instruction to complete it's execution.
ex.
console.log("one")
console.log("two")
console.log("three")

output -> one two three

Asynchronous :-
- Due to synchronous programing, sometimes imp. instruction get blocked due to some privious instruction, which causes a delay in the UI.


-> asynchronous code execution allows to execute next instruction immedeately and doesnot block the flow.

ex.
console.log("one")
console.log("two")
setTimeout(()=>{
   console.log("three)
},4000)
console.log("four")
console.log("five")
o/p-> 1,2,4,5,....3

callback in javascript:-

-> a callback function which passed as an argument of another function.

 callback hell:-
 -> it is a nested callback stacked below one after another forming a pyramid structure.

 -> this style of prograaming becomes difficult to understand and manage.


 Promise in javascript :-
 - it is a solution of callback hell.
 - stntax :-
 let promise = new Promise ((reslove,reject) =>{
  //satement
 })
- a javascript promise object can be ->>
1. pending -> the result is undefined
2. resloved -> the result is a value (fulfilled)
3. reject -> the result is an error

- promise.then((res) => (.....))
- promise.catch((err) =>{

})
- promise.catch((err) => {
  //statement
})

Async & Await in JS ->
- async function always return a promise.
- syntax :-
async function myFunc(){
  //statement
}
note- await pauses the execution of its surrounding asyn function untill the promise is settled.

API Handling/fetch API :-
- the fetch API provides an interface for fetching data.
- it uses request & responding object.
- the fetch() methods is used to fetch a data.
- syntax :-
 let demo = fetch(URL)

//josn -> javascript object notation 

Status code of Node JS :-
- 200 -> OK
- 201 -> Created
- 202 -> accepted
- 300 -> multiple choice
- 302 -> found
- 400 -> bad request
- 402 -> payment required
- 404 -> not found
- 406 -> not accept
- 408 -> request timeout
- 500 -> internal server error
- 502 -> bad gateway
- 504 -> gateway timeout


pratice  question :- (each 20 mark)

1. create a counter in javascript(increment & decrement).
2. create a simple web page with a button that changes text when cliked.


React JS:-
- react js is a fronted javascript library.
- react was developed by the facebook by software eng jordan walke.
- react is aslo known as react js or ReactJS.
- basically react is a tool for building UI(user interface) components.

NPX:-
- npx stands for node package execute.
- pupose -> it is an npm package runner bundle automatically with npm.
- function -> it allows you to run & execute javascript package directly from the npm without needing to install them permanently.
- storage -> it download the package to a temporary cache memory, execute the command & clear it up right after.

NPM:-
- nmp stands for node package manager.
- purpose -> it is the default package manager for node js.
- function -> it installs, updates & deletes javascript packages and dependencies for our project.
- storage -> it saves package permanetlly either locally inside our project's "node modules" folder or globally on our system.

React js history:-
- lastest version of react js is 19.2.7.
- initial release to the public was in july 2013.
- it was 1st used in 2011 for facebook's newsfeed features.
- initially react gained lots of hate for the mix of js + HTML but in later stage or now these days 45% of s/w developer used react js as the core library for s/w development.
- ".jsx" is the extension of react js.
- jsx stands for 'javascript XML' means javascript + html.

-------------------------------------------------------------------------------------------------

- when you are installing react it will have multiple way to install and setup but there are 2 common way that we are using react js is
1. CRA(create-react-app)
2. Vite(fastest way to install react js)

File structure of a react js folder ->
1. readme.md -> 
- we will use readme.md for white some description or outline of our project.
2. package.json ->
- it will keep scripts , versions details & dependency of our project.
3. package-lock.json ->
- it basically store dependency of package.json file.
4. .gitignore ->
- files & folder ignored by git tracking..
5. src(source folder) -> 
- it is the main source folder where we can create file & write code in it.
6. Public ->  
- Public is used to take our website logo that show publically and we can store images and videos in that public folder by creating separate separate folder.
7. node_modules -> 
Auto manages external dependencies that need for execute the project and we can say it is the god father of the react js.

NOTE- boiler print code - 
RAFCE -React arrow function component expression.
RFCE - React functional component expression.

React Hooks:-
- Hooks allow functions to have access to state & other react features without using classes.
- they provide direct API to react concept like props,state,context etc..
- basically hook is a function that let us "hook into" react state and lifecycle feature fromfunctional components.
- there are many types of hooks are there but most used hooks are..
1. useState()
2. useEffect()
3. useRef()
4. useMemo()
5. useContext()
6. useReducer()
7. useCallback()

1. useState() Hook in React->

- the react useState() hook allows us to track the state of a functional component.
- state generally refers to data or properties that need to be tracking in an application.

import useState ->
import {useState} from 'react'

initialize useState ->
- we initialize our state by calling useState in our function component.
- useState accepts an initial state & return two value.

 1. the current state
 2. a function that updates the state

syntax ->
 const [state,setState] = useState("initial value")
ex-> const [color,setState] = useState("red")

Closure in javascript:-
-------------------------
- A closure is the combination of a function and it's lexical environment, allowing the function to access variable from it's outer scope even the outer function has finished execution.
-practice Question:-
    1.write a function createCounter() that...initialize private variable count = 0 ,return an object with two methods.-increment()-increases count by 1 and getCount()-return current count.
    2.write a loop thet print number from 1 to 5 with a delay of 1sec each using setTimeout,but fix the closure issue.
    3.create a function add(a) that returns another function which takes b and returns a+b.

Spread Operator:-
-------------------
- The spread operator (...) in javascript is used to expand element of an array, objects or iterable into individual elements.
- Simply we can say that spread operator allows you to unpack values from arrays or objects.

Higher Order Function in javascript:-
---------------------------------------
- A function that takes another function as an argument or return a function.

-----------------------------------------d-23-7-26
UseEffect() Hook in react :-
- it is a react hook that lets us perform side effect in function component, such as...
  -> fecting data from an API 
  -> updating that DOM
  -> setting up timer
  -> adding event listner

synatx :-
import {useEffect} from "react";
useEffect (() => {
  //add side effects here
  return () => {
    // clean up code (optional)
  }
}, [dependencies]);

1. Runs on Every Render -> 
- if you don't provide any dependecy array, the effect runs after every render.
syntax :-

useEffect(() => {
  console.log("component rendered")
})

2. Runs only once (on mount)
- pass an empty  dependency array [].
syntax :-
useEffect(() => {
  console.log("component Mounted")
},[]);

3. Runs when dependency changes
- the effects runs only when the "count/dependency" changes.
syntax:-
useEffect(() =>{
  console.log("Component Mounted")
}, [dependency]);

4. cleanup function in useEffect
- useful for removing event listener , clearing timer etc..
syntax -
useEffect (() => {
  //add side effects here
  return () => {
    // clean up code (optional)
  }
}, [dependencies]);

usrRef() hooks in raect:-

-> useRef() is a react hook that let you store a value that does not cause re-render when it changes.

how we use it-

-> it stores a value using .current
->it does not re-render the component when updated.

used for-> 

- accessing dom element
- storing previoius value

pratice question ->
1. create a component that ->
- has a state count 
- uses useRef to store the previous value of count
- show both :
   - current count
   - previous count

2. create a component that ->
- tracks how many times the the component rendered.
- use useref
- display render count in UI.

3. create a component that ->
- start a timer using setInterval 
- store

4. create a component that -> 
    - display a div 
    - show it's width on screen 
    - uses useRef() to access DOM 

use -> ref.current.offsetWidth

5. create a component that -> 
    - display "first render" on first load.
    - display "updated" on subsequent renders

use -> use boolean ref like : isFirstRender

useMemo() Hooks in react JS :-
- useMemo is a react hook that optimizes performance by caching(memoization) a value so it doesn't get recalculate on every render.
- in simple words we can say - only recalculated when needed , otherwise reuse the old value.
- syntax :-
const memoization = useMemo (() => {
  //expensive calculation
  return result;
},[dependency]);

- it runs the function when dependency changes.
- otherwise , it return the cached value (memoized value/ storage value)

why use useMemo:-
- it prevent unnecessary calculation.
- improve performance 
- useful for heavy computation / calculation.

practice Question of useMemo -> 

1. Remove duplicate from list (using useMemo)
    - create an array with duplicate values. 
    - arr = [1,2,2,3,4,4,5]
    - use useMemo to return a unique list
    - add an input field 

2. Calculate total price 
    - create a list of product 
    - cart = [
        {
            name: 'Shirt', 
            price: 500
        }, 
        {
            name: 'Shoose', 
            price: 1500
        }, 
        {
            name: 'Cap', 
            price: 300
        }, 
    ]
    - calculate total price using useMemo() 
    - add a text input

3. Count Even Numbers 
    - create a large array of numbers (ex. 1 to 10,000)
    - count how many nubers are even
    - use useMemo for counting 
    - add another state (like toggle button)

usecallback hooks in react js :-
- useCallback is a react hook that remember a function so it doesn't get re-created on every render.
Why we use it :-
- in react , every time a component re-render & function are created again .
- this can cause unnecessary re-render in child component.
- so usecallback helps to prevent that problem.

- syntax:-

const memoizedFunction=useCallback(()=>{
   //function logic
},[dependencies])

useContext Hooks in react :-


useReducer Hooks in react js:-
- useReducer is a react hook used to manage complex state logics.
- we can say it is the powerful version of usesatae .
- best to use , when -> 
  - state has multiple values.
  - logic is complex
  - many action changes the state

- syntax  :-
const[state,dispatch] =userReducer(reducer,initialization);
- where, state -> current value
         dispatch -> function to send action
         reducer -> function that updates the state

virtual DOM in react js:-

-> virtual dom is a lightweight copy of the real DOM.
->like we can say->
   -real dom=Actual house
   - virtual dom =a blueprint(copy of the house)

process of a virtual DOM->

-. instaed of changing tjhe real dom every time ,react uses virtual dom for

      - updates the virtual dom
      - compares it with the previoius version
      - changes only necessary parts in real dom.

why virtual dom is useful?

-faster update
-efficient rendering
-avoid unnecessery full page reload
- improve performance

React router DOM in react-js:-
- react router dom is a library used in react to handle navigation between pages without reloading the whole websites.
- take a example ->
- /home
- /about
- /contact

- react router lets you switch between these pages without refreshing the page .

Axios in react JS:-
- axios is a popular javascript library used to make HTTP request (API call) from the broswer.
 - it helps you fetch data from API's
 - works with GET,POST,PUT,PATCH,DELETE
 - return data in a clean json format
 - mainlly easier than fetfch()


For installing tailwind in react-app  
 npm install -D tailwindcss@3 postcss autoprefixer
 npx tailwindcss init -p

