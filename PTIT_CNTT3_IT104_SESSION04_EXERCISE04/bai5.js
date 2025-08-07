function displayStaffInfo(staff) {
    console.log("nhan vien: ".concat(staff.name, ", Age: ").concat(staff.age, ", ID: ").concat(staff.employeeId, ", phong: ").concat(staff.department));
}
var staff = {
    name: "Nguyen Van A",
    age: 30,
    employeeId: "EMP001",
    department: "IT"
};
displayStaffInfo(staff);