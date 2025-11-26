package com.example.student_api.exception;

import org.springframework.http.*;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<String> handleValidation(MethodArgumentNotValidException ex) {
        String msg = ex.getFieldError() != null
                ? ex.getFieldError().getDefaultMessage()
                : "Validation error";
        return ResponseEntity.badRequest().body(msg);
    }
}
