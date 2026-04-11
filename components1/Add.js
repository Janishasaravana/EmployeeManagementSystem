import { useState } from "react";
function Add() {
  
  const [employee, setEmployee] = useState({
    
    name: "",
    mail: "",
    role: "",
    salary: ""
  });
const handleChange = (e) => {
  setEmployee({
    ...employee,
    [e.target.name]: e.target.value
  });
};
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://localhost:8080/employee", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...employee,
        salary: Number(employee.salary)
      })
    });

    const data = await response.text();
    console.log(data);
    alert("Employee added successfully");

  } catch (error) {
    console.error(error);
  }
};
 

  return (
    <div className="cont-add mt-4">

      <h2 className="text-center mb-4">Add Employee</h2>

      <form onSubmit={handleSubmit}>

        <div className="row mb-3">

          {/* <div className="col-12 col-md-6 col-lg-6">
            <input
              type="number"
              name="id"
              placeholder=" ID"
              className="form-control input-design"
              value={employee.id}
              onChange={handleChange}
            />
          </div> */}

          <div className="col-12 col-md-6 col-lg-6">
            <input
              type="text"
              name="name"
              placeholder="janisha"
              className="form-control input-design"
              value={employee.name}
              onChange={handleChange}

            />
          </div>
        

        
          <div className="col-12 col-md-6 col-lg-6">
            <input
              type="email"
              name="mail"
              placeholder="abc@gmail.com"
              className="form-control input-design"
              value={employee.mail}
              onChange={handleChange}
            />
          </div>

          <div className="col-12 col-md-6 col-lg-6">
            <input
              type="text"
              name="role"
              placeholder=" Role"
              className="form-control input-design"
              value={employee.role}
              onChange={handleChange}

            />
          </div>
        

        <div className="col-12 col-md-6 col-lg-6">
          <input
            type="number"
            name="salary"
            placeholder="salary "
            className="form-control input-design"
            value={employee.salary}
              onChange={handleChange}

          />
        </div>

        <div className="text-center">
          <button className="btn btn-success btn-lg px-4">Add Employee</button>
        </div>
      </div>
      </form>

    </div>
  );
}

export default Add;