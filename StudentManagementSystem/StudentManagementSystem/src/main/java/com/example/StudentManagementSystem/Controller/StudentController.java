package com.example.StudentManagementSystem.Controller;


import com.example.StudentManagementSystem.Model.Student;
import com.example.StudentManagementSystem.Service.IStudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin("http://localhost:5173")
@RestController
@RequestMapping("/students")
@RequiredArgsConstructor
public class StudentController  {

    private final IStudentService studentService;

    @GetMapping
    public ResponseEntity<List<Student>> getStudent(){
        return new ResponseEntity<>(studentService.getStudents(), HttpStatus.OK);
    }

    @PostMapping
    public Student addStudent(@RequestBody Student student){
        return studentService.addStudent(student);
    }

    @PutMapping("/update/{id}")
    public Student updateStudent(@RequestBody Student student, @PathVariable  Long id){
        return  studentService.updateStudent(student, id);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable Long id) {
        studentService.deleteStudent(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT); // 204 = successfully deleted
    }


    @GetMapping("/student/{id}")
    public  Student getStudentById(@PathVariable Long id){
        return studentService.getStudentById(id);
    }
}
