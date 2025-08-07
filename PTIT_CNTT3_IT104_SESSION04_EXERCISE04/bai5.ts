interface person {
    name: string;
    age: number;
}
interface employee {
    employeeId: number;
    department: string;
}
type staffMember = person & employee;

function displayStaffInfo(staff: staffMember): void {
    console.log(`nhan vien: ${staff.name}, Age: ${staff.age}, ID: ${staff.employeeId}, phong: ${staff.department}`);
}
let staff: staffMember = {
    name: "Nguyen Van A",
    age: 30,
    employeeId: "EMP001",
    department: "IT"
};
displayStaffInfo(staff);