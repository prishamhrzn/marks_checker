const button = document.getElementById("check");

button.addEventListener("click", function(){
    const marks = Number(document.getElementById("marks").value);
    const result = document.getElementById("result");


    if (marks>=80){
        result.textContent = "Distinction";
    }
    else if (marks>=40){
        result.textContent = "Pass";
    }
    else{
        result.textContent = "Fail";
    }
});










// alert("Hello Everyone");
// prompt("Enter you name");

// let age = Number(prompt("Enter your age:"));
//  let age = 20;
// if (age>=18)
// {
//     console.log("You can vote");
// }
//     else
//     {
//         console.log("You cannot vote");
//     }
 
// let number = Number(prompt("Enter a number:"));

// if (number>=0) {
//     console.log("Positive Number");
// }
// else{
//     console.log("Negative Number")
// }

// let temperature = Number(prompt("Enter the temperature:"));

// if (temperature>30){
//     console.log("Hot");
// }
// else if(temperature<15) {
//     console.log("Cold");
// }
// else{
//     console.log("Nice");
// }


// let marks = Number(prompt("Enter your marks:"));

// if (marks>=80){
//     console.log("Distinction");
// }

// else if(marks>=40){
//     console.log("Pass");
// }
// else{
//     console.log("Fail");
// }