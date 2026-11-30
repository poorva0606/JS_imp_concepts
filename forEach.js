//contains 3 parameters : item , index , array

let students = [
    {name : "Poorva" , age :20},
    {name : "Riya" , age : 21},
    {name : "Priya" , age : 22}
]

students.forEach((student , index , array) =>{
    console.log(student.name + " " + student.age);
    console.log(index);
})