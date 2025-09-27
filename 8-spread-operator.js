const first = [1, 2, 3];
const second = [4, 5];
const merged = [...first, ...second];

console.log(merged);

const student = { name: "Dominion", level: 200 };
const newStudent = { ...student, school: "LASU" };

console.log(newStudent);