//task 1
/*
let age = parseInt(prompt("Enter age:"));

if (age >= 0 && age <= 12) {
    console.log("Child");
} 
else if (age >= 13 && age <= 19) {
    console.log("Teenager");
} 
else if (age >= 20 && age <= 59) {
    console.log("Adult");
} 
else if (age >= 60) {
    console.log("Senior Citizen");
} 
else {
    console.log("Invalid Age");
}    
*/


//Task 2
/*
let units = parseInt(prompt("Enter units consumed:"));
let bill;

if (units <= 100) {
    bill = units * 5;
} else if (units <= 200) {
    bill = (100 * 5) + (units - 100) * 7;
} else {
    bill = (100 * 5) + (100 * 7) + (units - 200) * 10;
}

console.log("Total Bill = ₹" + bill);
*/

//Task 3
/*
let units = parseInt(prompt("Enter units consumed:"));
let bill;

if (units <= 100) {
    bill = units * 5;
} else if (units <= 200) {
    bill = (100 * 5) + (units - 100) * 7;
} else {
    bill = (100 * 5) + (100 * 7) + (units - 200) * 10;
}

console.log("Total Bill = ₹" + bill);
*/

//Task 4
/*let balance = 10000;
let withdrawal = parseFloat(prompt("Enter withdrawal amount:"));

if (withdrawal <= balance) {
    balance -= withdrawal;
    console.log("Withdrawal Successful");
    console.log("Remaining Balance = ₹" + balance);
} else {
    console.log("Insufficient Funds");
}
*/

//Task 5
/*
let username = prompt("Enter username:");
let password = prompt("Enter password:");

if (username === "admin" && password === "12345") {
    console.log("Login Successful");
} else {
    console.log("Invalid Username or Password");
}
*/

//task 6
/*
let recharge = parseFloat(prompt("Enter recharge amount:"));

if (recharge >= 499) {
    console.log("Netflix Offer");
} else if (recharge >= 299) {
    console.log("2GB Extra Data");
} else {
    console.log("No Offer");
}
*/

//Task 7
/*
let color = prompt("Enter signal color (Red, Yellow, Green):");
switch (color.toLowerCase()) {
    case "red":
        console.log("Stop");
        break;

    case "yellow":
        console.log("Ready");
        break;

    case "green":
        console.log("Go");
        break;

    default:
     console.log("Invalid Signal Color");
}
*/

//Task 8
/*
let workingDays = parseInt(prompt("Enter total working days:"));
let presentDays = parseInt(prompt("Enter present days:"));

let attendance = (presentDays / workingDays) * 100;

console.log("Attendance Percentage = " + attendance.toFixed(2) + "%");

if (attendance >= 75) {
    console.log("Eligible");
} else {
    console.log("Not Eligible");
}
*/

//Task 9
/*
let ticketPrice = 500;
let tickets = parseInt(prompt("Enter number of tickets:"));

let totalAmount = ticketPrice * tickets;
let gst = totalAmount * 0.05;
let finalAmount = totalAmount + gst;

console.log("Total Amount = ₹" + totalAmount);
console.log("GST (5%) = ₹" + gst);
console.log("Final Amount = ₹" + finalAmount);
*/

//Task 10
/*
let foodCost = parseFloat(prompt("Enter food cost:"));
let discount = 0;

if (foodCost > 2000) {
    discount = foodCost * 0.10; // 10% discount
}

let finalBill = foodCost - discount;

console.log("Food Cost = ₹" + foodCost);
console.log("Discount = ₹" + discount);
console.log("Final Bill = ₹" + finalBill);
*/

//Task 11
/*let age = parseInt(prompt("Enter Age:"));
let height = parseFloat(prompt("Enter Height (cm):"));
let weight = parseFloat(prompt("Enter Weight (kg):"));

if (age >= 18) {
    if (height >= 160) {
        if (weight >= 55) {
            console.log("Eligible for Police Recruitment");
        } else {
            console.log("Rejected: Weight must be at least 55 kg");
        }
    } else {
        console.log("Rejected: Height must be at least 160 cm");
    }
} else {
    console.log("Rejected: Age must be at least 18 years");

}
*/

//Task 12
/*
let m1 = parseFloat(prompt("Enter marks of Subject 1:"));
let m2 = parseFloat(prompt("Enter marks of Subject 2:"));
let m3 = parseFloat(prompt("Enter marks of Subject 3:"));
let m4 = parseFloat(prompt("Enter marks of Subject 4:"));
let m5 = parseFloat(prompt("Enter marks of Subject 5:"));

let total = m1 + m2 + m3 + m4 + m5;
let percentage = (total / 500) * 100;

let grade;

if (percentage >= 90) {
    grade = "A+";
} else if (percentage >= 80) {
    grade = "A";
} else if (percentage >= 70) {
    grade = "B";
} else if (percentage >= 60) {
    grade = "C";
} else {
    grade = "Fail";
}

console.log("Total Marks = " + total);
console.log("Percentage = " + percentage.toFixed(2) + "%");
console.log("Grade = " + grade);
*/


//Task 13
/*
let time = parseInt(prompt("Enter time (0-23 format):"));
if (time >= 6 && time < 14) {
    console.log("Morning Shift");
} 
else if (time >= 14 && time < 22) {
    console.log("Afternoon Shift");
} 
else {
    console.log("Night Shift");
}
*/

//Task 14
/*
let age = parseInt(prompt("Enter Age:"));
let salary = parseFloat(prompt("Enter Salary:"));
let experience = parseFloat(prompt("Enter Experience (Years):"));

if (age >= 21 && salary >= 25000 && experience >= 2) {
    console.log("Eligible for Loan");
} else {
    console.log("Not Eligible for Loan");
}
*/

//Task 15 
/*
let distance = parseFloat(prompt("Enter distance in KM:"));
let fare;

if (distance <= 5) {
    fare = distance * 20;
} else {
    fare = (5 * 20) + ((distance - 5) * 15);
}

console.log("Total Fare = ₹" + fare);
*/

//Task 16
/*
let num = parseInt(prompt("Enter a number:"));
for (let i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}
*/

//Task 17
/*
let length = parseInt(prompt("Enter password length:"));
if (length < 6) {
    console.log("Weak Password");
} else if (length <= 10) {
    console.log("Medium Password");
} else {
    console.log("Strong Password");
}
*/

//Task 18
/*
let experience = parseFloat(prompt("Enter experience in years:"));
let salary = parseFloat(prompt("Enter salary:"));

let bonusPercent = 0;

if (experience <= 2) {
    bonusPercent = 0.05;
} else if (experience <= 5) {
    bonusPercent = 0.10;
} else {
    bonusPercent = 0.20;
}

let bonus = salary * bonusPercent;
let totalSalary = salary + bonus;

console.log("Bonus = ₹" + bonus);
console.log("Total Salary = ₹" + totalSalary);
*/

//Task 19
/*
let i = 10;
while (i >= 1) {
    console.log(i);
    i--;
}

console.log("Happy New Year");
*/

//Task 20
/*
let degree = prompt("Degree completed? (yes/no):");
let communication = prompt("Communication skill (good/bad):");
let techScore = parseFloat(prompt("Enter technical score:"));

if (degree.toLowerCase() === "yes") {

    if (communication.toLowerCase() === "good") {

        if (techScore >= 70) {
            console.log("Selected for Interview");
        } else {
            console.log("Rejected: Technical score must be 70 or above");
        }

    } else {
        console.log("Rejected: Communication skill must be Good");
    }

} else {
    console.log("Rejected: Degree must be completed");
}
*/