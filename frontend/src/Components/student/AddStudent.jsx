
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import axios from "axios";

const AddStudent = () => {
    let navigate = useNavigate();

    const [students,setStudents] = useState({
        firstName: "",
        lastName: "",
        email : "",
        department: ""
    });

   const { firstName, lastName, email, department } = students;

    const handleChange = (e) =>{
          setStudents({...students,[e.target.name] : e.target.value});
    };

    const saveStudents = async(e) => {
        e.preventDefault();
        await axios.post("http://localhost:8080/students",students);
        navigate("/view-students");
    };



  return (
    <div className='col-sm-8 py-5 px-5 offset-2 shadow'>
        <form onSubmit={(e)=> saveStudents(e)}>
            <div className='input-group mb-5'>
                <label className='input-group-text' htmlFor='firstName'>First Name:</label>
                <input type='text' name='firstName' className='form-control col-sm-6' id='firstName' required value={firstName} 
                onChange={(e)=>handleChange(e)}/>
            </div>
            <div className='input-group mb-5'>
                <label className='input-group-text' htmlFor='lastName'>Last Name:</label>
                <input type='text' name='lastName' className='form-control col-sm-6' id='lastName' required value={lastName} onChange={(e)=>handleChange(e)}/>
            </div>
            <div className='input-group mb-5'>
                <label className='input-group-text' htmlFor='email'> Email: </label>
                <input type='email' name='email' className='form-control col-sm-6' id='email' required value={email} onChange={(e)=>handleChange(e)}/>
            </div>
            <div className='input-group mb-5'>
                <label className='input-group-text' htmlFor='firstName'>Department:</label>
                <input type='text' name='department' className='form-control col-sm-6' id='department' required value={department} onChange={(e)=>handleChange(e)}/>
            </div>
            <div className='row mb-5'>
                <div className='col-sm-2'>
                    <button type="submit" className='btn btn-outline-primary btn-lg' >Save</button>
                </div>
                   <div className='col-sm-2'>
                    <Link  to={"/view-students"} type="submit" className='btn btn-outline-warning btn-lg' >Cancel</Link>
                </div>
            </div>
             
        </form>
    </div>
  )
}

export default AddStudent