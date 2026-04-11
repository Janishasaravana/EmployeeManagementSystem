import logo from './employeelogo.jpg';
import logo1 from './female-avatar-images-png.webp';
import { Link } from 'react-router-dom';
function EmpNav(){
    return(
        <div>
<div className="topbar d-flex align-items-center px-3">
<div className="d-flex align-items-center">

<button className="btn" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasScrolling" aria-controls="offcanvasScrolling">
  
  
        <img 
        src={logo} 
        alt="logo" 
        width="60" 
        height="60" 
        className="me-2"
    /> EMS
  
    </button>
    </div>
    <div className="flex-grow-1 text-center">
    <h4 className="m-0 fw-bold">EMPLOYEE MANAGEMENT SYSTEM</h4>
  </div>


  <div style={{ width: "120px" }}></div>

</div>

<div className="offcanvas offcanvas-start" data-bs-scroll="true" data-bs-backdrop="false" tabindex="-1" id="offcanvasScrolling" aria-labelledby="offcanvasScrollingLabel">
 
  <div className="offcanvas-header">
    <h5 className="offcanvas-title" id="offcanvasScrollingLabel"><img 
        src={logo1} 
        alt="logo" 
        width="40" 
        height="40" 
        className="me-2"
    />welcome!!</h5>
    <button type="button" className="btn-close" data-bs-dismiss="offcanvas"></button>
</div>

     <div className="offcanvas-body pt-5">
    
      <ul className="navbar-nav flex-column me-auto mb-2 mb-lg-0 mt-4">
        <li className="nav-item"> 
          <Link className="nav-link active" aria-current="page" to="/">Home</Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link" to="/about">About</Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link " to="/login" >Login user</Link>
            </li>

        <li className="nav-item">
          <Link className="nav-link " to="/register" >Register new user</Link>
            </li>

        </ul>
        
  </div>
</div>
    
<div className="d-flex justify-content-center gap-4 mt-4 flex-wrap">
<div className="card " style={{width: "18rem"}}>
  <img src={logo} className="card-img-top" alt="..."/>
  <div className="card-body">
    
  <Link to="/add" className="btn btn-primary">Add Employee</Link>
  </div>
</div>

<div className="card" style={{width: "18rem"}}>
  <img src={logo} className="card-img-top" alt="..."/>
  <div className="card-body">
    
  <Link to="/view" className="btn btn-primary">view Employee</Link>
  </div>
</div>

<div className="card" style={{width: "18rem"}}>
  <img src={logo} className="card-img-top" alt="..."/>
  <div className="card-body">
    
  <Link to="/update" className="btn btn-primary">update Employee</Link>
  </div>
</div>

<div className="card" style={{width: "18rem"}}>
  <img src={logo} className="card-img-top" alt="..."/>
  <div className="card-body">
    
  <Link to="/delete" className="btn btn-primary">delete Employee</Link>
  </div>
</div>
</div>

        </div>
    )
}
export default EmpNav;