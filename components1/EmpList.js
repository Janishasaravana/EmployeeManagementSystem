import { useEffect,useState } from "react";
function EmpList(){
    const[emp,setEmp] =useState([]);
    useEffect(()=>{
        fetch("http://localhost:8080/employees")
        .then(res => res.json())
        .then(data => setEmp(data));
    },[]);

    return(
        <div>
            <h2>EMPLOYEE LIST</h2>
            <ul>
                {emp.map(e => (
                <li key ={e.id}>
                    {e.name} - {e.mail} - {e.role}
                </li>
                ))}
            </ul>
        </div>
    )
}
export default EmpList;