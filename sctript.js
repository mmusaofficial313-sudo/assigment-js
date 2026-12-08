// Part 1: Nested Loops & Strings (Task 20–25)


//Task 20 — Nested For Loops

// var firstNames = ["Ali", "Bilal"];
// var lastNames = ["Raza", "Khan"];

// for (var i = 0; i < firstNames.length; i++) {
//     for (var j = 0; j < lastNames.length; j++) {
//         console.log(firstNames[i] + " " + lastNames[j]);
//     }
// }






//Task 21 — Changing Case


// var city = prompt("Enter your city name:");

// console.log("Uppercase: " + city.toUpperCase());
// console.log("Lowercase: " + city.toLowerCase());






//Task 22 — String Length and Slice


// var text = "JavaScript";

// console.log("Total Length: " + text.length);
// console.log("First 4 Characters: " + text.slice(0, 4));





//Task 23 — Finding Segments

// var sentence = "I am learning JavaScript";

// var result = sentence.indexOf("JavaScript");

// if (result !== -1) {
//     console.log("Word found at index: " + result);
// } else {
//     console.log("Not found");
// }





//Task 24 — Finding Character

// var name = "Muhammad";

// console.log("First Character: " + name.charAt(0));
// console.log("Middle Character: " + name.charAt(3));
// console.log("Last Character: " + name.charAt(name.length - 1));





//Task 25 — Replacing Characters

// var text = "This is a bad day. Bad weather too.";

// var result1 = text.replace("bad", "good");
// var result2 = text.replaceAll("bad", "good");

// console.log("Replace: " + result1);
// console.log("Replace All: " + result2);





//Mini-Assignment A — Text & Name Formatter

// var name = prompt("Enter your name:");

// name = name.trim();
// name = name.toLowerCase();

// var formattedName = name.charAt(0).toUpperCase() + name.slice(1);

// var sentence = prompt("Enter a sentence:");

// sentence = sentence.replaceAll("spam", "***");

// console.log("Formatted Name: " + formattedName);
// console.log("Clean Sentence: " + sentence);






//PART 2Numbers, Math & Randomness (Task 26–30)

//Task 26 — Rounding Numbers

// var num = 4.6;

// console.log("Round: " + Math.round(num));
// console.log("Floor: " + Math.floor(num));
// console.log("Ceil: " + Math.ceil(num));




//Task 27 — Generating Random Numbers

// var dice = Math.floor(Math.random() * 6) + 1;

// var otp = Math.floor(Math.random() * 100) + 1;

// console.log("Dice Number: " + dice);
// console.log("Random OTP: " + otp);




//Task 28 — Converting Strings to Numbers

// var a = "45";
// var b = "19.99";

// var num1 = parseInt(a);
// var num2 = parseFloat(b);

// console.log("First Number: " + num1);
// console.log("Second Number: " + num2);

// console.log("Addition: " + (num1 + num2));




//Task 29 — Strings to Numbers and Numbers to Strings

// var value = "120";

// var number = Number(value);

// console.log(number);
// console.log(typeof number);

// var text = (120).toString();

// console.log(text);
// console.log(typeof text);



//Task 30 — Controlling Decimal Length

// var bill = 123.45678;

// var result = bill.toFixed(2);

// console.log("Final Bill: " + result);





//Mini-Assignment B — Billing & Lucky Draw Helper


// var price = Number(prompt("Enter item price:"));
// var quantity = Number(prompt("Enter quantity:"));

// var subtotal = price * quantity;

// var discount = subtotal * 0.10;

// var afterDiscount = subtotal - discount;

// var tax = afterDiscount * 0.05;

// var total = afterDiscount + tax;

// var coupon = Math.floor(Math.random() * 10) + 1;

// console.log("Subtotal: " + subtotal);
// console.log("Discount: " + discount);
// console.log("Tax: " + tax);
// console.log("Final Total: " + total.toFixed(2));
// console.log("Lucky Coupon: " + coupon);






//PART  3 Dates & Times (Task 31–34)



// Task 31 — Current Date and Time


// var today = new Date();

// console.log("Current Date and Time: " + today);



//Task 32 — Extracting Date and Time



// var today = new Date();

// var year = today.getFullYear();
// var month = today.getMonth();
// var day = today.getDay();
// var hours = today.getHours();
// var minutes = today.getMinutes();

// console.log("Year: " + year);
// console.log("Month Index: " + month);
// console.log("Day of Week: " + day);
// console.log("Hours: " + hours);
// console.log("Minutes: " + minutes);



// Task 33 — Specifying a Date and Time



// var eventDate = new Date("December 25, 2026");

// var currentDate = new Date();

// var milliseconds = eventDate.getTime();

// var difference = eventDate - currentDate;

// console.log("Event Date: " + eventDate);
// console.log("Milliseconds: " + milliseconds);
// console.log("Difference: " + difference);




//Task 34 — Changing Date and Time

// var date = new Date();

// date.setFullYear(2027);
// date.setMonth(5);
// date.setDate(15);

// console.log("Updated Date: " + date);




//Mini-Assignment C — Event Reminder Date Builder



// var month = Number(prompt("Enter month (1-12):"));
// var day = Number(prompt("Enter day (1-31):"));

// var year = new Date().getFullYear();

// var eventDate = new Date(year, month - 1, day);

// var formattedDate =
//     eventDate.getFullYear() + "-" +
//     String(eventDate.getMonth() + 1).padStart(2, "0") + "-" +
//     String(eventDate.getDate()).padStart(2, "0");

// console.log("Event Date: " + formattedDate);







// Part 4: Functions & Switch Statements (Task 35–40)
// Task 35 — Basic Function



// function greetStudent() {
//     console.log("Welcome to JavaScript!");
// }

// greetStudent();




//Task 36 — Passing Data to Functions


// function calculateArea(width, height) {
//     var area = width * height;
//     console.log("Area: " + area);
// }

// calculateArea(10, 5);



//Task 37 — Returning Data from Functions


// function applyDiscount(price, discountPercent) {
//     var discount = price * discountPercent / 100;

//     return price - discount;
// }

// var finalPrice = applyDiscount(1000, 20);

// console.log("Final Price: " + finalPrice);





//Task 38 — Local vs Global Variables

// var globalName = "Ali";

// function showName() {
//     var localName = "Bilal";

//     console.log("Global: " + globalName);
//     console.log("Local: " + localName);
// }

// showName();

// console.log(globalName);

// Local variable cannot be accessed outside the function





// Task 39 — Switch Statements


// var day = 3;

// switch (day) {
//     case 1:
//         console.log("Monday");
//         break;

//     case 2:
//         console.log("Tuesday");
//         break;

//     case 3:
//         console.log("Wednesday");
//         break;

//     case 4:
//         console.log("Thursday");
//         break;

//     case 5:
//         console.log("Friday");
//         break;
// }






//Task 40 — Switch with Default


// var day = 8;

// switch (day) {
//     case 1:
//         console.log("Monday");
//         break;

//     case 2:
//         console.log("Tuesday");
//         break;

//     case 3:
//         console.log("Wednesday");
//         break;

//     case 4:
//         console.log("Thursday");
//         break;

//     case 5:
//         console.log("Friday");
//         break;

//     case 6:
//         console.log("Saturday");
//         break;

//     case 7:
//         console.log("Sunday");
//         break;

//     default:
//         console.log("Invalid Day");
// }









//Mini-Assignment D — Student Result & Grading Utility


// Function to calculate total marks

// function calculateTotal(m1, m2, m3) {
//     return m1 + m2 + m3;
// }

// // Function to calculate percentage

// function calculatePercentage(total) {
//     return (total / 300) * 100;
// }

// // Taking student information

// var name = prompt("Enter Student Name:");

// var mark1 = Number(prompt("Enter English Marks:"));
// var mark2 = Number(prompt("Enter Computer Marks:"));
// var mark3 = Number(prompt("Enter Math Marks:"));

// // Calculations

// var total = calculateTotal(mark1, mark2, mark3);

// var percentage = calculatePercentage(total);

// // Finding grade

// var grade;

// if (percentage >= 80) {
//     grade = "A";
// } else if (percentage >= 70) {
//     grade = "B";
// } else if (percentage >= 60) {
//     grade = "C";
// } else if (percentage >= 50) {
//     grade = "D";
// } else {
//     grade = "F";
// }

// // Switch statement

// // var remark;

// // switch (grade) {
// //     case "A":
// //         remark = "Excellent";
// //         break;

// //     case "B":
// //         remark = "Very Good";
// //         break;

// //     case "C":
// //         remark = "Good";
// //         break;

// //     case "D":
// //         remark = "Needs Improvement";
// //         break;

// //     case "F":
// //         remark = "Fail";
// //         break;

// //     default:
// //         remark = "Invalid Grade";
// // }

// // // Displaying result

// // console.log("Student Name: " + name);
// // console.log("Total Marks: " + total);
// // console.log("Percentage: " + percentage.toFixed(2) + "%");
// // console.log("Grade: " + grade);
// // console.log("Remark: " + remark);