let [first, second, ...rest] = numbers;
console.log(first, second, rest);

let student = {
  name: "Shivam",
  age: 21,
  course: "IT"
};

const { name: studentName, age: studentAge } = student;
console.log(studentName, studentAge);


console.log(Object.keys(student));
console.log(Object.values(student));
console.log(Object.entries(student));

let newStudent = Object.assign({}, student, { year: 2026 });





let json = JSON.stringify(student);
let parsed = JSON.parse(json);
