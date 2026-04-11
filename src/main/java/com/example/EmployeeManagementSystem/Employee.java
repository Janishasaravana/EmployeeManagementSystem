package com.example.EmployeeManagementSystem;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Positive;

@Entity
@Table(name="employeedb")
public class Employee {
@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
//@Positive(message="id should be in positive only")
private Integer id;
private String name;
private String mail;
private String role;
private double salary;

public Employee() {
	
}

public int getId() {
	return id;
}

public void setId(Integer id) {
	this.id = id;
}

public String getName() {
	return name;
}

public void setName(String name) {
	this.name = name;
}

public String getMail() {
	return mail;
}

public void setMail(String mail) {
	this.mail = mail;
}

public String getRole() {
	return role;
}

public void setRole(String role) {
	this.role = role;
}

public double getSalary() {
	return salary;
}

public void setSalary(double salary) {
	this.salary = salary;
}

public Employee(Integer id, String name, String mail, String role, double salary) {
	super();
	this.id = id;
	this.name = name;
	this.mail = mail;
	this.role = role;
	this.salary = salary;
}
}
