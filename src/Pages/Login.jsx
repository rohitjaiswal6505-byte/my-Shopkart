 import { useState } from "react";
 
 function Login()
{

    const[user, setUser]=useState({email:"",pass:""});

    const setValues=(e)=>{
           setUser({...user,[e.traget.name]:e.target.value})
    }

    const handleChange=(e)=>
    {
        e.preventDefault();
    }
    return(<><h2>This is Login Component</h2>
    
    
    <form onSubmit={handleChange}>
    
        <input type="email" 
         name="email" 
         placeholder="Enter your email" 
          onChange={setValues}/>


        <input type="password" name="pass" placeholder="Enter your password"  onChange={setValues}/>
        <input type="submit" value="register"/>

        <p>{user.email}-----{user.pass}</p>
    </form>
    
    </>)
}
export default Login