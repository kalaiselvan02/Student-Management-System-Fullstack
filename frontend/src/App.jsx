import React from 'react'
import StudentsView from './Components/student/StudentsView'
import "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Navbar from "./Components/Navbar";
import { BrowserRouter as Router, Routes,Route } from 'react-router-dom'
import Home from './Home';
import AddStudent from './Components/student/AddStudent';
import EditStudent from './Components/student/EditStudent';
import StudentProfile from './Components/student/StudentProfile';

const App = () => {
  return (
    <main className='container mt-5'>
  
      <Router>
        <Navbar />
        <br />
        <Routes>
          <Route exact path="/" element={<Home />} ></Route>
           <Route exact path="/view-students" element={<StudentsView/>} ></Route>
           <Route exact path="/add-student" element={<AddStudent/>} ></Route>
           <Route exact path="/edit-student/:id" element={<EditStudent/>} ></Route>
           <Route exact path="/student-profile/:id" element={<StudentProfile/>} ></Route>
        </Routes>

      </Router>
       
    </main>
  )
}

export default App