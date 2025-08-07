var students = [
    { name: "bách", age: 20, email: "bach@gmail.com" }
];
function displayStudents(students) {
    for (var i = 0; i < students.length; i++) {
        console.log("t\u00EAn t\u00F4i l\u00E0 ".concat(students[i].name, ", t\u00F4i ").concat(students[i].age, " tu\u1ED5i, email c\u1EE7a t\u00F4i l\u00E0 ").concat(students[i].email));
    }
}
displayStudents(students);
