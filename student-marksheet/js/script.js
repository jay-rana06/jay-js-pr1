let no = prompt("Enter RollNo");
let name = prompt("Enter Name");
let sub1 = parseInt(prompt("Enter Web Development Mark"));
let sub2 = parseInt(prompt("Enter English Mark"));
let sub3 = parseInt(prompt("Enter Evs Mark"));
let sub4 = parseInt(prompt("Enter Tvs Mark"));

let total = sub1 + sub2 + sub3 + sub4;
let percentage = total / 4;

let grade;
let result;

if (sub1 < 33 || sub2 < 33 || sub3 < 33 || sub4 < 33 || percentage < 33) {
    result = "Dobo";
    grade = "-";
} else {
    result = "Pass";

    if (percentage >= 90) {
        grade = "A+";
    } else if (percentage >= 80) {
        grade = "A";
    } else if (percentage >= 70) {
        grade = "B+";
    } else if (percentage >= 60) {
        grade = "B";
    } else if (percentage >= 50) {
        grade = "C";
    } else {
        grade = "D";
    }
}

document.getElementById(`name`).innerText = name;
document.getElementById(`no`).innerText = no;
document.getElementById(`sub1`).innerText = sub1;
document.getElementById(`sub2`).innerText = sub2;
document.getElementById(`sub3`).innerText = sub3;
document.getElementById(`sub4`).innerText = sub4;
document.getElementById(`total`).innerText = total;
document.getElementById(`percentage`).innerText = percentage;
document.getElementById(`grade`).innerText = grade;
document.getElementById(`result`).innerText = result;