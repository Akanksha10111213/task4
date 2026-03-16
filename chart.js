// alert()
// let num = prompt("enter the number: ")
// num = 10Number(num)

// let a = num + 10

// console.log(a);



// let num = Number(prompt("The first number is : "))
// let num1 = Number(prompt("the second number is :  "))

// num2 = (num + num1)

// console.log("sum is:" + num2);


// console.log(Boolean("123"));

// console.log(Boolean("123"));

// console.log(Boolean());



// console.log(Number("123"*5));


// console.log(Number(true+false));


// console.log(Number("100"&& "50"));
    // or 

//     let num = Number("100")
// let num1 = Number("50")

// let difference = num-num1

// console.log("difference is : "+ difference);




// console.log(Boolean("we are happy"));



// console.log(Number("null"+1));
// console.log(Number(null));
// console.log(Number(undefined+10));
// console.log(Number(null+"123"));




// console.log(Number("10" && 20));
// console.log(Number("10"+20));


// let num = 25
// if(num>20){
// console.log(("the number is greater than 20"));

// }else{
//     // console.log("the number is not greater than 20");
    
// }




// let age = prompt("Enter the age category")28
// if(age>20){
//     console.log("Your eligible for voting");
    
// }else{
//     console.log("Your not eligible for vote");
    
// }




// let num = Number(prompt("The number is : "))
// if (num>10){
//     console.log("the number is positive");
    
// }else(num<10)
// {

// console.log("the number is negative");

// }




// let num = Number(prompt("enter the number"))
// if(num %  2==0){
//     console.log("even");
    
// }else{
//     console.log("odd");
    
// }




// let num = [Number(prompt("the number is:"))]
// let num1 = [Number(prompt("the number is: "))]
// let num2 = [Number(prompt("the number is: "))]
// if(num2>=num1 && num2>=num){
//     console.log("largest num is: ",num2);
    
// }else(num2<=num1 && num2<=num1)
// {
//     console.log("the largest num is:",num);
    
// }





// let temp = Number(prompt("temperature"))

// if(temp>35){
//     console.log("hot day");
    
// }else(temp<35)
// {
//     console.log("cold day");
    
// }




// let mark = Number(prompt("the student marks "))
// if(mark>=35){
//     console.log("the student is passed");
    
// }else
// {
//     console.log("the student is failed");
    
// }



// let Name = "Akanksha"
// let password1 = "1234"
// let username = prompt("the username")
// let password = prompt("the password is:")
// if(username== Name && password == password1){
//     console.log("valid login");
    
// }else{
//     console.log("invalid login");
    
// }





// let year = 2028
// if(year % 4 == 0 && year % 100 !==0)
    
//     {
// console.log(year+"is a leap year");

// }else{
//     console.log("this is not a leap year");
    
// }




// let time = prompt("enter time:")
// time = Number(time)
// if(time>=5 && time<=12){
//     alert("morning");
    
// }else if(time>=12 && time<=17)
// {
//     alert("afternoon");
    
// }
// else if(time>=17&& time<=21)
// {
//     alert("evening");
    
// }
// else if(time>=21 && time<=24){
//     console.log("night");
    
// }
// else{
//     alert("invalid")
// }




// let sal1 = 50000
// let sal2 = 30000
// let sal = Number(prompt("the salary"));
// let tax = 0;
// // sal = Number(sal)
// if(sal >= 50000){
// tax = sal*0.20;
// }
    
// else if(sal >= 30000){
//     tax= sal * 0.10;
    
// }
// else{
//     tax = 0;
// }
// alert("the tax is:",+ tax);





// for(let i = 1; i<=10; i++){
//     console.log(i);
    
// }





// let i = 10

// while(i>=0){
//     console.log(i);
    
// }





for (let i = 1; i <=50;i++){
    if(i%2===0){
        console.log(i);
        
    }
}




for (let i = 1; i <=50;i--){
    if(i% 2 !==0){
        console.log(i);
        
    }
}




let num = Number(prompt("enter the number: "))
for(let i = 1; i <= 10;i++){
    console.log(num + "+" + i+"="+(num+i));
    
}




let sum = 0;
for(let i = 0 ; i <= 100; i++){
    sum+= i;
}
console.log("sum of the numbers: "+ sum);
