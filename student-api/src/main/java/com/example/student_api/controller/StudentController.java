package com.example.student_api.controller;
import com.example.student_api.entity.Student;
import com.example.student_api.entity.Student;
import com.example.student_api.repository.StudentRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:4200")  // autoriser l'app Angular
public class StudentController {

    @Autowired
    private StudentRepository repo;

    // GET /api/students
    @GetMapping
    public List<Student> all() {
        return repo.findAll();
    }

    // GET /api/students/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Student> get(@PathVariable Long id) {
        return repo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST /api/students
    @PostMapping
    public ResponseEntity<?> create(@Valid @RequestBody Student s) {
        if (s.getAge() < 20) {
            return ResponseEntity
                    .badRequest()
                    .body("Student must be at least 20 years old");
        }
        Student saved = repo.save(s);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // PUT /api/students/{id}
    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id,
                                    @Valid @RequestBody Student s) {
        if (s.getAge() < 20) {
            return ResponseEntity
                    .badRequest()
                    .body("Student must be at least 20 years old");
        }
        if (!repo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        s.setId(id);
        Student updated = repo.save(s);
        return ResponseEntity.ok(updated);
    }

    // DELETE /api/students/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
