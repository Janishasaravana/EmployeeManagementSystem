
import { useEffect, useState } from "react";

function View() {
  const [employee, setEmployees] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/employee")
      .then(res => res.json())
      .then(data => setEmployees(data));
  }, []);

  return (
    <div>
      <h2>Employee List</h2>
      <table border = "1">

        <thead>
          <tr> 
            <th>ID </th>
             <th> NAME </th>
             <th> ROLE </th>
             <th> MAIL </th>
              <th>SALARY </th>

          </tr>
          </thead>

          <tbody>
            {employee.map(emp => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.role}</td>
              <td>{emp.mail}</td>
              <td>{emp.salary}</td>
            </tr>
             ))} 
             </tbody>
       </table>
        </div>
    
  );
}
export default View;