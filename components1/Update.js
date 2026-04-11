
import { useState } from "react";

function Update() {

  const [employee, setEmployee] = useState({
    id: "",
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

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch(`http://localhost:8080/employee/${employee.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(employee)
    })
    .then(() => {
      alert("Employee Updated");
      console.log(employee);
    });
  };

  return (
    <div className="cont-add mt-4">

      <h2 className="text-center mb-4">Update Employee</h2>

      <form onSubmit={handleSubmit}>

        <div className="row mb-3">

        
          <div className="col-12 col-md-6 col-lg-6">
            <input
              type="number"
              name="id"
              placeholder="ID "
              className="form-control input-design"
              value={employee.id}
              onChange={handleChange}
            />
          </div>

          <div className="col-12 col-md-6 col-lg-6">
            <input
              type="text"
              name="name"
              placeholder="New Name"
              className="form-control input-design"
              value={employee.name}
              onChange={handleChange}
            />
          </div>

          <div className="col-12 col-md-6 col-lg-6">
            <input
              type="mail"
              name="mail"
              placeholder="Email"
              className="form-control input-design"
              value={employee.mail}
              onChange={handleChange}
            />
          </div>

          <div className="col-12 col-md-6 col-lg-6">
            <input
              type="text"
              name="role"
              placeholder="New Role"
              className="form-control input-design"
              value={employee.role}
              onChange={handleChange}
            />
          </div>

          <div className="col-12 col-md-6 col-lg-6">
            <input
              type="number"
              name="salary"
              placeholder="New Salary"
              className="form-control input-design"
              value={employee.salary}
              onChange={handleChange}
            />
          </div>

        </div>

        <div className="text-center">
          <button className="btn btn-warning btn-lg px-4">
            Update Employee
          </button>
        </div>

      </form>

    </div>
  );
}

export default Update;