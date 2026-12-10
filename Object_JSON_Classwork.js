// A list of 5 Students
const students =[
    {name: "Adamu",   className: "JSS 1", score: 72 },
    {name: "Salisu",  className: "SSS 1", score: 100 },
    {name: "Abdul",   className: "SSS 2", score: 62 },
    {name: "Sagir",   className: "PRI 1", score: 52 },
    {name: "Adamu",   className: "NUR 1", score: 72 },
     ];
      // getting the total list of students
     console.log("Total students:",students.length);
     
     //adding student to the existing array
function addStudent(list, student){
   list.push(student)
}
const sixthStudent ={ name: " Aliyu", className: "JSS 3", score: 56}
console.log("After adding 1 Student the total become:", sixthStudent);

// finding a student using the findByName function
function findByName(list, name){
   return list.find((student) => student.name ===name);
}
console.log("found:", findByName(students, "Salisu"));
console.log("not found:", findByName(students, "nuhu"));

//finding the class average
function classAverage(list){
   if(list.length ===0){
      return 0;
   }
   const totalScore = list.reduce((total, student) => total+ student.score,0);
   return totalScore/list.length;
}
console.log("The total class Average is ", classAverage(students));
// JSON.stringify() 
const studentsJson = JSON.stringify(students);
console.log("Students as JSON:\n", studentsJson);

// `JSON.parse()` 
const normalStudents = JSON.parse(studentsJson);

// Access index `0` of the parsed array to get the first student object, and then access its `name` property.
console.log("First student's name after parsing JSON:", normalStudents[0].name);

// Finding the top student based on score
function topStudent(list) {
  if (list.length === 0) {
    return null;
  }

  // Start with the first student as the current leader and compare each remaining student.
  return list.reduce((top, current) => {
    return current.score > top.score ? current : top;
  }, list[0]);
}

console.log("Top student:", topStudent(students));
