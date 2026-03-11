// question 1: Print numbers from 1 to 10 using a for loop

/*for (let i = 1; i <= 10; i++) {
   console.log(i);
}
// 1st way to print even numbers using a while loop
// question 2: Print even numbers  using a while loop
let n = prompt("number1");
n = Number(n);
while (n % 2 !== 0) {
   n++;
}
console.log(n);
// 2nd way to print even numbers using a while loop
// question 2: Print even numbers using a while loop

let m = prompt("number2");
m = Number(m);
while (true) {
   if (m % 2 === 0) {
       console.log(m);
       break;
   }
   m++;
}

//countdown (using a do while loop)

for (let i = 26; i > 0; i--) {
    console.log(i);
}


let a = 53;
do {
    console.log(a);
    a--;
}
while (a > 0);

//👉 while loop is used when we know the ended value 
//  👉 for loop is used when we know the starting value and ending value
// 👉 do while loop is used when we want to execute the code at least once before checking the


//Question4
let sum = 0;
for(let i=1; i<=50;i++){
    sum= sum+i;
    console.log(sum);
}
 console.log( "sum is:"+sum);

//Question5
let i=1;
let n = 5*i;
while(n<=50){
    console.log("5x"+i+"="+n);
    i++;
}
//Question6

let num=prompt("number");
num =Number(num);
for(let i=1;i<=num.length ; i++ )
{
    if(num%2!==0){
        console.log(num);
    }
}

//Question7
let password;
let correctPassword = "sheryians";
do{
  password =prompt("password ");
}while(password!=="sheryians");
console.log(password);

let password;
 let correctPassword ;
do{
  password =prompt("password ");
 correctPassword = "sheryians";
}while(password!=="sheryians");
console.log(password);

 //👉 we can not use the "let keyword" inside the do loop in js because it will throw an error 
 //👉it is a incorrect way to use the "let keyword "inside the do loop
//👉 we can use the "let keyword" outside the do loop and then use it inside the



// Question8
let string ="Hello";
for(let i=0;i<string.length;i++){
    console.log(string[i]);
}

// Question9
let  number = 20;
while(number>=1){
    console.log(number);
    number--;
}
// Question10

let value = prompt("value");
value = Number(value);
console.log(value + 2);
  let n = prompt("number");
  n =Number(n);
  for(let i=1;i<=5;i++){
    console.log("Hello");
  }
let a =prompt("value1");
let b=prompt("value2");
a=Number(a);
b=Number(b);
for(let i=1;i<b ;i++){
if(i!==a){
    console.log("i");
}
}

let  n =prompt("number");
n =number(n);
for(let i=n ; i>=1;i--){
    if(i%7===0){
        console.log(i);
        break;
    }
}

let   n= prompt("number");
n =Number(n);
 let sum =n;
let count =0;
while((sum+n)<=100){
 sum =sum+n;
 count++;
}
console.log( "count" +count+1, "sum"+sum ,"sum+n"+(sum+n));

                                                                                                             

//Question1

let  n =prompt("value");
n = Number(n);
let count =0;
let    double= n;
while(double<100){
      double= 2*n;
count++;
}
console.log(m);
console.log("count:"+count );
console.log("n:"+n);



let start =prompt("start");
let target =prompt("target");
let count = 0;
let add;
for(let i=1;i>=target;i++ ){
 add = 7+ start;
 count++;
}


let number =prompt("number");
number =Number(number);
let sum =0;
while(number%2===0){
   sum = sum+number;
     console.log(number);
}
 
/*
//🙌 function

function add(a,b,c){
    console.log(a+b+c);
}
add(1,2,3);

 let n = prompt("value");
function check(v){
if(v.trim()===null){
    console.log("the value is blank");
}else{
    console.log("not blank");
}
}
check(n);
let val;
function first( val){
    function second( ){
val();
    }
}

first(function(){
console.log("hello");
})
 
let  a= [1,2,3,4,5];
let b=a;
console.log(b.pop());
console.log(b);
console.log(a);

// in array  , if we use the pop method it will remove the last element from the array and return it
// if we assign the array to another variable and then use the pop method on that variable, it will also affect the original array
// because both variables are pointing to the same array in memory
// the value of both the array will be the same after using the pop method but we apply pop operation on second  variable so the value of second variable will be changed but the original array value will also changed


*/
//array
/*
let arr=[1,2,3,4,5];
console.log(arr[2]);
arr.push(12);
console.log(arr);
 let arr1 =[];
for(let i=1;i<=5;i++){
   let n= prompt("value");
   arr1.push(n);
}
console.log(arr1);

let arr2=[];
for(let i=1;i<=5;i++){
let a =prompt("number");
a =Number(a)
if(isNaN(a)){
continue;
}
else{
    arr2.push(a);
}
}

console.log(arr2);


let b =prompt("value");
let arr =[];
while(b!=="exist"){
    arr.push(a);
    b=prompt("value");
}
console.log(arr);

let arr3=["roshni",1,3,"Gamini",24,7];
for(let i=0;i<=arr3.length;i++){
    
}

let arr =[12,24,35,36];
arr.forEach(function(val){
    console.log(val);
})
let sum = arr[0]+arr[1]+arr[2]+arr[3];
console.log(sum);

let arr =[];

for(let i=1;i<=100;i++){
arr.push(i);

}
console.log(arr);

let arr2=[1,2,3,4,5,6,7];

if(i%2===0){
    console.log(arr2);
}

let arr=[11,22,33,44,55,66,77,88];
let arr2 =[];
arr.forEach(function(val){
if(val%2!==0){
    arr2.push(val);
}
}
);
console.log(arr2);


let arr = [1,2,3,4,5,6,7,8,9];
 arr.filter(function(val){
if(val>5){
    return true;
}
else  return false;
 })
 

 let arr =["Roshni","Gamini",1,2,3,4];
  let  ans=arr.filter(function(val){
if(typeof(val)==="string"){
    return true;
}
else return false;
 });
console.log(ans);

let arr =["Roshni","Gamini",1,2,3,4];
  let  ans=arr.filter(function(val){
if(typeof(val)==="number"){
    return true;
}
else return false;
 });
console.log(ans);

let arr =["Roshni","Gamini",1,2,3,4];
  let  ans=arr.filter(function(val){
if(typeof(val)==="string"){
    return true;
}
else return false;
 });
console.log(ans);

let arr =[1,2,3,4,"Roshni","Gamini",undefined,"Sahil", undefined,null];
let ans =arr.filter(function(val){
if(typeof(val)==="string" || typeof(val)==="number" ){
    return true;
}
else return false;
});

console.log(ans);

let obj={
    name:"Roshni",
    age:21,
    class:"CSIT",
    city:"Bhopal",
    year:"2nd"
}
console.log(obj);
console.log(obj.name);
console.log(obj.class);
console.log(obj.age);
console.log(obj.year);


let obj ={
    name:"Roshni",
    age:21,
    hobbies:["art and craft","book reading","dancing"],

}

console.log(obj.hobbies[1]);


let arr =[ {
model:"iphone 16",
color:"white",
price:3211
},
  {
    model:"iphone",
    color:"grey",
    price:24556
}];
console.log(arr[0].price);

🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈                                                              
                   DOM
🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈🎈

*/

/*  🦚🦚🦚  promise   🦚🦚🦚*/

async function fetchData() {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    if (!res.ok) {
      throw new Error(`HTTP error! Status: ${res.status}`);
    }
    const data = await res.json();  // Parses JSON correctly
    console.log(data);              // JSON data from API
  } catch (error) {
    console.error("Error during fetch:", error);
  }
}

fetchData();

