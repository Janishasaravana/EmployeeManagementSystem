import { useState } from "react";

function Delete() {

  const [employee, setEmployee] = useState({
    id: ""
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
      method: "DELETE"
    })
    .then(() => {
      alert("Employee Deleted by Id");
      console.log("Deleted ID:", employee.id);

      setEmployee({ id: "" });
    });
  };

  return (
    <div className="cont-add mt-4">

      <h2 className="text-center mb-4">Delete Employee</h2>

      <form onSubmit={handleSubmit}>

        <div className="row mb-3 justify-content-center">

          
          <div className="col-12 col-md-6 col-lg-6">
            <input
              type="number"
              name="id"
              placeholder="Enter Employee"
              className="form-control input-design"
              value={employee.id}
              onChange={handleChange}
            />
          </div>

        </div>

        <div className="text-center">
          <button className="btn btn-danger btn-lg px-4">
            Delete Employee
          </button>
        </div>

      </form>

    </div>
  );
}

export default Delete;