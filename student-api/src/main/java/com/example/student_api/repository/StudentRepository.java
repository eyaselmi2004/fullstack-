package com.example.student_api.repository;


import com.example.student_api.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.student_api.entity.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {
}
