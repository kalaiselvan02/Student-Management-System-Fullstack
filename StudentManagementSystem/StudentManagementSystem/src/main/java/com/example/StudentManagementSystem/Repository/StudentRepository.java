package com.example.StudentManagementSystem.Repository;

import com.example.StudentManagementSystem.Model.Student;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {

     Optional<Student> findByEmail(String email);


}
