package com.example.EmployeeManagementSystem;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
	@Service
	public class EmployeeService {
	@Autowired
	private EmployeeRepository repo;
	public List<Employee> getAll(){
		return repo.findAll();
	}
	public Employee addEmployee(Employee s) {
		return repo.save(s);
	}

	public void deleteEmployee(int id){
		repo.deleteById(id);
	}
	public Employee updateEmployee(int id, Employee stu) {
		Employee ex = repo.findById(id).orElse(null);
	    if(ex!=null) {
	    ex.setName(stu.getName());
	    ex.setMail(stu.getMail());
	    ex.setRole(stu.getRole());
	    ex.setSalary(stu.getSalary());

	   return repo.save(ex);
	}
	    return null;
	}
	}
//	public Employee updateEmployee(int id,Employee stu) {
//		Employee s = repo.findById(id).orElse(null);
//		if(s!=null) {
//			s.setName(stu.getName());
//			s.setMail(stu.getMail());
//			s.setRole(stu.getRole());
//			s.setSalary(stu.getSalary());
//			
//			return repo.save(s);
//		}
	
	
	
	

