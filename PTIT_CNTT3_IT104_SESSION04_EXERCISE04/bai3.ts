interface Student {
    name: string;
    age: number;
    email: string;
}
let students: Student[] = [
    { name: "bách", age: 20, email: "bach@gmail.com" }
];
function displayStudents(students: Student[]): void {
    for (let i = 0; i < students.length; i++) {
        console.log(`tên tôi là ${students[i].name}, tôi ${students[i].age} tuổi, email của tôi là ${students[i].email}`);
    }
}
displayStudents(students);
