// case sensative
// interpretter
// camal case

// document.getElementById('demo').innerHTML="Hello world from js code";

// document.getElementById('demo').innerHTML="center";

// document.getElementById('demo').innerHTML="rgb(255,0,0)";

// --------------------------------------------------

// Ways to display JavaScript code

// 1- covsole

// 2- alert

// 3-document.getElementById().innerHTML=

// 4-document.write()

//  -------------------------------------------------

// var x= 8;
// var y= 4;
// var z= x+y;

// console.log(z);

// alert(z);

// document.getElementById().innerHTML= z;

// document.write(z);

// ---------------------------------------------------


// variable

// type:
// var let const

// name:
// -not start with number but Contain with number.
// -not reserved word.
// -not contain special Character. _ $

// ---------------------------------------------


// Data Type

// var x= 8; -> naumber
// var y= 5.4; -> naumber
// var w= "sama"; -> string
// var z= '4'; -> string
// var z= '@'; -> string
// var t= true; -> boolean
// var f= false; -> boolean

// -------------------------------------------

// Array -> store

// var name= ["hashem","ahmad","mohamed","selim",2,6,false];
// console.log(names[30]); --> undefined ---> Something that is known but has no value
// console.log(typeof names); --> Object

// --------------------------------------------

// Object -> Stored and contains values ​​and their description

// var person = {
//     // Key : value
//     firstName : "sama",
//     lastName : "selim",
//     color : "perpeal"
// }

// console.log(person["lastName"]); --> barket notation
// console.log(person.color); --> dot notation
// console.log(typeof names); --> Object

// -------------------------------------------

// undefined -----  notdefined(error) ----- null(null)

// -------------------------------------------

// function ---> block of statment 

// function getData(){
//     console.log(1303);
//     console.log(900);
//     console.log(655);
// }

// getData(); calling function

// function getData(fname,color){
//     console.log("my Name is" + fname + "And My Color is" +color);
// }

// getData("Sama","red");
// getData();
// getData("Selim","yellow");

// function getData() {
//     var x = 8;
//     var y = 4;
//     var z = x + y;
//     return z;
// }

// var w = getData() + 20;
// console.log(w);

// ----------------------------------------------
// ----------------------------------------------

// if statment 

// var x = prompt("What is the price of Product?")

// if (x < 20) {
//     alert("cheap")
// } else if (x == 20) {
//     alert("cool")
// } else if (x > 20) {
//     alert("expensive")
// } else {
//     alert("Not A Number")
// }

// ----------------------------------------------
// ----------------------------------------------
// ----------------------------------------------




function convertDollar() {
    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");

    if (dollar == "") {
        result.innerHTML = "Enter Data";
        return false;
    } else if (isNaN(dollar)) {
        result.innerHTML = "Enter Numder Not Text";
        return false;
    } else if (dollar < 0) {
        result.innerHTML = "Enter Postive Numder";
        return false;
    } else if (dollar == 0) {
        result.innerHTML = "Enter Numder Rather Than Zero";
        return false;
    } else {
        result.innerHTML = dollar *55 + " Egyption Pound";
        return false;
    }
}



