//console.log(`hello`)

//window.alert(`this is start`)

// document.getElementById("he").textContent = "mr.beast";




//console.log(`my name is ${name}`)

//console.log(`my age is ${age}`)

//console.log(`my study are over ${study}`)

// document.getElementById(`1`).textContent=`my name is ${name}`
// document.getElementById(`2`).textContent=`my age is ${age}`
// document.getElementById(`3`).textContent=`my study is ${study}`


// let username ;santhosh

// username=window.prompt(`what is your username`)

// console.log(username);


//  let username ;
// document.getElementById(`submit`).onclick=function(){
//     username=document.getElementById('text').value;
//     console.log(`yourname name summit${username}`)
// 

// COUNTER PROGRAM

// const increasebtn = document.getElementById("increasebtn");
// const resetbtn = document.getElementById("resetbtn");
// const decreasebtn = document.getElementById("decreasebtn");
// const hello = document.getElementById("hello");
// let count = 0;

// increasebtn.onclick = function(){
//     count++;
//     hello.textContent = count;
// }

// decreasebtn.onclick = function(){
//     count--;
//     hello.textContent = count;
// }

// resetbtn.onclick = function(){
//     count = 0;
//     hello.textContent = count;
// }

// const rollon = document.getElementById("rollon");
// const goo = document.getElementById("goo");
// const max = 6; // Define your maximum number here
// let randomnumber = 0;

// rollon.onclick = function() {
//   randomnumber = Math.floor(Math.random() * max) + 1;
//   goo.textContent = randomnumber;
// };

// const userage = document.getElementById("userage");
// const result = document.getElementById("result");
// const button = document.getElementById("button");

// button.onclick = function() {
//   let account = Number(userage.value);

//   if (account === 200) {
//     result.textContent = "You need to meet the manager of the bank";
//   } else if (account < 1000) {
//     result.textContent = "-100 for not maintaining minimum balance";
//   } else {
//     result.textContent = "1 rupee cashback for maintaining minimum balance";
//   }
// };

// const checkboxbtn = document.getElementById("checkboxbtn");
// const visabtn = document.getElementById("visabtn");
// const passwordbtn = document.getElementById("passwordbtn");
// const touristvisa = document.getElementById("touristvisabtn");
// const paymentresultbtn = document.getElementById("paymentresultbtn");
// const succesfulbtn = document.getElementById("succesfulbtn");
// const submitbtn = document.getElementById("submitbtn");

// submitbtn.onclick = function() {
//   if (checkboxbtn.checked) {
//     succesfulbtn.textContent = "You are subscribed!";
//   } else {
//     succesfulbtn.textContent = "You are NOT subscribed";
//   }

//   if (visabtn.checked) {
//     paymentresultbtn.textContent = "You are paying with Visa";
//   } else if (passwordbtn.checked) {
//     paymentresultbtn.textContent = "You are paying with MasterCard";
//   } else if (touristvisa.checked) {
//     paymentresultbtn.textContent = "You are paying with Tourist Visa";
//   } else {
//     paymentresultbtn.textContent = "You must select a payment type";
//   }
// };


// const numberbtn = document.getElementById("numberbtn");
// const buttonbtn = document.getElementById("buttonbtn");
// const textbtn = document.getElementById("textbtn");

// buttonbtn.onclick = function() {
//   let day = Number(numberbtn.value);

//   if (day === 1) {
//     textbtn.textContent = "this is monday";
//   }

//    if (day === 2) {
//     textbtn.textContent = "this is TUESDAY";
//   }
//    if (day === 3) {
//     textbtn.textContent = "this is WESNEDAY";
//   }
//    if (day === 4) {
//     textbtn.textContent = "this is THURSADAY";
//   }
//   else{
//     textbtn.textContent="this is incorrect nummber"
//   }
// };

let day = 144;
switch(day){
    case 13:
    console.log(`this is correct code`)
    break;
    case 14:
    console.log(`this is wronng code`)
    break;
    case 15:
    console.log(`this is correct code`)
    break;
    default:
        console.log("warning 2 more attempt")

}








