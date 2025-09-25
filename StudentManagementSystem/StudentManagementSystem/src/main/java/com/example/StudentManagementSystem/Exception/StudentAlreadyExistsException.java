package com.example.StudentManagementSystem.Exception;

public class StudentAlreadyExistsException  extends  RuntimeException{

    public StudentAlreadyExistsException(String message){
        super(message);
    }

}
