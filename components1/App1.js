// import logo from './logo.svg';
import '../App.css';
import {Routes,Route} from 'react-router-dom';
import EmpList from './EmpList';
import EmpNav from './EmpNav';
import Login from './Login';
import Register from './Register';
import Home from '../components1/Home';
import Contact from './Contact';
import About from './About';
import Add from './Add';
import View from './View';
import Update from './Update';
import Delete from './Delete';


const App=() =>{
  return(
    <div>
      <EmpNav/>
      <Routes>
        <Route path="/home" element={<Home />}/>
        <Route path="/about" element={<About/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/employee" element = {<EmpList/>} />
        <Route path="/add" element={<Add />} />
        <Route path="/view" element={<View />} />
        <Route path="/update" element={<Update/>} />
        <Route path="/delete" element={<Delete />} />
      </Routes>
      {/* <h2>EMPLOYEE MANAGEMENT SYSTEM</h2> */}
    </div>
  );
}
export default App;
