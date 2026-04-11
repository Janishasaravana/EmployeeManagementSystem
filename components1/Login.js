import { useState } from 'react';
function Login(){
const [name,setName]= useState("");
const [pass,setPass]=useState("");
const[mess,setMess]=useState("");
const submit1=(e)=>{
    e.preventDefault();
    console.log("button clicked");
    if(name==="" || pass===""){
    setMess("fill the essential details");
    return;
    }
    
    fetch("http://localhost:8080/login",{
        method: "POST" ,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
        userName: name,
        passWord: pass
      })
    })
    .then(res => res.text())
    .then(data => {
      setMess(data);
    })
    .catch(err => {
      console.log(err);
      
    });
  };


return(

    <div className="cont">
      <h3>LOGIN FORM</h3>
        <form onSubmit={submit1}>
          <div className="cont1">
        <label>
            USERNAME
        </label>
        <input type = "text"
               value={name}
               onChange={(e)=>setName(e.target.value) }/>
               
<br></br>

<label>
            PASSWORD
        </label>
        <input type = "password"
               value={pass}
               onChange={(e)=>setPass(e.target.value) }/>
               </div>
               <br></br>
<button className="btn btn-success btn-lg" type="submit">Login</button>
<br></br>
        </form>
     <p>{mess}</p>
    </div>
)
}
export default Login;
