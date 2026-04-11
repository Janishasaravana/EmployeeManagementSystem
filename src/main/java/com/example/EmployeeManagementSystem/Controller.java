package com.example.EmployeeManagementSystem;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
@RestController

@RequestMapping("/employee")
@CrossOrigin(origins = "http://localhost:3000")

public class Controller {
	
	@Autowired
	private EmployeeService service;

	@GetMapping
	public List <Employee>getAll() {
		return service.getAll();
	}
	@PostMapping
	public String add( @RequestBody Employee stu)  {
		service.addEmployee(stu);
		System.out.println("data received");
		return "employee added successfully";
		
	}
	@PutMapping("/{id}")
	public String update(@PathVariable int id,
	                    
	                     @RequestBody Employee stu ) {
	     service.updateEmployee(id,stu);
	     return ("Employee updated successfully");
	}
	
	@DeleteMapping("/{id}")
	public String delete(@PathVariable int id) {
	    service.deleteEmployee(id);
	    return "Employee deleted successfully";
	}

	}


