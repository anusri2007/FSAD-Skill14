import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Auth.css";

function Login() {

const [user,setUser] = useState({
username:"",
password:""
});

const navigate = useNavigate();

const handleChange = (e)=>{
setUser({...user,[e.target.name]:e.target.value});
};

const handleSubmit = (e)=>{
e.preventDefault();

axios.post("http://localhost:8080/login",user)
.then((res)=>{

if(res.data){
localStorage.setItem("userId",res.data.id);
navigate("/home");
}else{
alert("Invalid Credentials");
}

});
};

return(

<div className="login-container">

<div className="login-card">

<h2>Login</h2>

<form onSubmit={handleSubmit}>

<input
type="text"
name="username"
placeholder="Username"
onChange={handleChange}
/>

<input
type="password"
name="password"
placeholder="Password"
onChange={handleChange}
/>

<button type="submit">LOGIN</button>

</form>

<p className="create-account" onClick={()=>navigate("/register")}>
Create Account
</p>

</div>

</div>

);

}

export default Login;