// Task 13.1: User Management System (Using Classes)

console.log("Task 13.1: User Management System\n");


class User {
    constructor(userName,mobileNum ,age) {
        this.userName = userName ;
        this.mobileNum = mobileNum ;
        this.age = age ;
    }
    getUserDetails() {
        console.log(`\nUser Name : ${this.userName} \nMobile Number : ${this.mobileNum} \nAge : ${this.age}`);
    }
    isAdult() {
        if(this.age >= 18) {
            console.log("Adult : True");
            ;
        }
        else {
            console.log("Adult : False");
        }
    }
}

const user1 = new User ("Alice", "9372564980", 22);
const user2 = new User ("Bob", "9272627256", 18);
const user3 = new User ("Charlie", "7837363920", 17);

const users = [user1, user2, user3]

for(let i=0; i<users.length ; i++) {
    users[i].getUserDetails();
    users[i].isAdult();
}


// TASK 13.2 - WORKING WITH JSON

console.log("\n\n\nTask 13.2 - WORKING WITH JSON\n");

const jsonData = `[
    { "username": "Alice", "mobileNum": "9372564980", "age": 22 },
    { "username": "Bob", "mobileNum": "9272627256", "age": 18 },
    { "username": "Charlie", "mobileNum": "7837363920", "age": 17 }
]`;

const userz = JSON.parse(jsonData);

for (let i = 0; i < users.length; i++) {
    console.log(`${userz[i].username} - ${userz[i].mobileNum} - ${userz[i].age}`);
}

const jsonOutput = JSON.stringify(userz, null, 2);
console.log('\n',jsonOutput);


