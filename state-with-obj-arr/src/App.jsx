import { useState } from "react";

function App() {
  const [user, setuser] = useState({
    name: "Aryan",
    age: 21,
    city: "Mumbai"
  })

  const [course, setcourse] = useState([
    "Learn React",
    "Practice JavaScript",
    "Build a project"
  ])

  const [students, setStudents] = useState([
    { id: 1, name: "Rahul", marks: 75 },
    { id: 2, name: "Priya", marks: 82 },
    { id: 3, name: "Aman", marks: 68 }
  ]);

  function updateUser() {
    setuser(prev => ({
      ...prev, //copies the user properties to prev
      age: prev.age + 1
    }))
    console.log(user.age)
  }

  function addcourse() {
    setcourse(prev => {
      if (prev.includes("Learn Tailwind")) return prev
      return [...prev, "Learn Tailwind"]
    })
    console.log(course)
  }

  function updatemrks(){    
    setStudents(prev=> prev.map(student=>{
      if(student.name === "Priya"){
        return {...student,marks: 90}
      }
      return student
    }))
  }

  return (
    <>
      <h1>{user.name}</h1>
      <p>Age: {user.age}</p>
      <p>City: {user.city}</p>
      <button onClick={updateUser}>Update</button><br></br>
      <button onClick={addcourse}>Add Course</button>
      {course.map((e, idx) => {
        return <p key={idx}>{e}</p>
      })}

      <br></br>
      <button onClick={updatemrks}>Marks</button>
      {students.map((e)=>{
        return <p key={e.id}>{e.name} - {e.marks}</p>
      })}

    </>
  )
}
export default App