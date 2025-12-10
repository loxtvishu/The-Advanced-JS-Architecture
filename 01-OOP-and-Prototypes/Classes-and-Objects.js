/*
Question: 01 :-
Aapko ek class Person create karni hai. Is class ke andar do properties honi chahiye: name aur age. Saath hi, ek method greet bhi honi chahiye jo person ka introduction print kare, jaise "Hello, my name is [name] and I am [age] years old."
*/
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    greet() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old`);

    }
}
let p1 = new Person("vishu", 18);
p1.greet();

/*
📝 Question: 02 :- 
Aapko ek class Car create karni hai.
Is class me do properties honi chahiye:
brand
color
Lekin yahan twist ye hai:
👉 Agar user color provide nahi kare, to color default 'black' set hona chahiye.
*/

class Car {
    constructor(brand, color = "black") {
        this.color = color;
        this.brand = brand;
    }
}
let c1 = new Car("Alto");
console.log(c1);


/*
Q3. Student Reference Challenge (Tricky)

Scenario:
Aap ek student management system develop kar rahe ho. System me student records update karne ka feature hai. Aapko ensure karna hai ki object reference behavior aur method usage dono sahi samjhe jaaye.

Task:

Ek Student class banaye jisme:

Property: name

Method: updateName(newName) → student ka name update kare
Ek student object create karo (s1).
Ek doosra variable (s2) banaye jo same object ko refer kare.
Phir s2 me naya Student object assign karo.

Question / Challenge:
Ab s1 aur s2 ke names kya honge?
Explain karo kyun JavaScript me ye behavior hota hai.

*/

class Student {
    constructor(name) {
        this.name = name;
    }
    updateName(newName) {
        this.name = newName;
    }
}

let s1 = new Student("Vishu");
let s2 = s1; // Reference to same object
s2.updateName("Saini"); // Updates both s1 and s2
console.log(s1.name); // "Saini"
console.log(s2.name); // "Saini"

let s3 = new Student("Rahul"); // New object
s2 = s3; // s2 now points to new object
s2.updateName("Amit");
console.log(s2.name); // "Amit"
console.log(s1.name); // "Saini" (unchanged)


/*
Q4. Rectangle Area Calculation

Scenario:
Aap ek simple geometry tool bana rahe ho jisme rectangles ke area calculate karne hain.

Task:

Ek Rectangle class banao.
Properties: width, height
Method: area() → jo rectangle ka area return kare

Twist / Requirement:

Agar width ya height nahi diya gaya, to dono default 1 ho.
Verify karo ki area() correct value return kare default aur custom dimensions ke liye.
*/

class Rectangle {
    constructor(width = 1, height = 1) {

        if (!isNaN(width) && !isNaN(height)) {
            this.width = width;
            this.height = height;
        }
        else {
            console.log("Please Enter width/height in Numerical form");

        }
    }

    area() {
        return (this.height * this.width);
    }
}
let R1 = new Rectangle(4, 3);
console.log(R1.area());

/*

Q5. Bank Account Management

Scenario:
Aap ek advanced banking system develop kar rahe ho jisme account holders ke balance ke saath kuch extra rules implement karne hain.

Task:

BankAccount class banao.

Properties:

accountNumber
balance (default 0)
lastTransaction → ek string jo last transaction status store kare

Methods:

deposit(amount) → balance add kare + lastTransaction update kare
withdraw(amount) → balance subtract kare agar enough balance ho, otherwise warning + lastTransaction update kare
getBalance() → current balance return kare
getLastTransaction() → last transaction status return kare

Twist / Interview-Level Requirements:

Validation: deposit/withdraw me non-numeric values reject karo
Withdraw me balance se zyada amount attempt → fail + warning
lastTransaction me amount, type (deposit/withdraw), status (success/fail) store karo
Object should encapsulate balance and lastTransaction properly (cannot modify directly outside class)

*/

class BankAccount {
    constructor(accountNumber, lastTransaction = "No Transaction yet", balance = 0) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.lastTransaction = (typeof lastTransaction === "string") ? lastTransaction : (console.error("please, enter last transaction in terms of error."), "No Transaction yet");
    }
    deposit(amount) {
        !isNaN(amount) && typeof amount === "number" ? (this.balance += amount, this.lastTransaction = `You have successfully deposited Rs. ${amount}.`) : console.log("Please enter a numeric value!");
    }
    withdraw(amount) {
        if (!isNaN(amount) && typeof amount === "number") {
            (amount <= this.balance) ? (this.balance -= amount, this.lastTransaction = `You have successfully withdrawn Rs. ${amount}.`) : console.warn("Insufficient balance to withdraw the requested amount!");
        }
        else console.log("Please Enter the Non - Numeric value !.......");
    }
    getbalance() {
        return this.balance;
    }
    getLastTransaction() {
        return this.lastTransaction;
    }
}

let user1 = new BankAccount(23465462, "No Transaction yet", 56);
console.log(b1.getbalance());
b1.deposit(50);
console.log(b1.getbalance());
console.log(b1.getLastTransaction());
