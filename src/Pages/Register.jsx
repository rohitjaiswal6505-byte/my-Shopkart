import { useState } from "react"
  function Register()
{ 
    const [name,setName]=useState();
    const [email, setEmail]=useState();
    const [pass, setPass]=useState();
        const handlChange=(e)=>{

            alert("Your registration done successfully......"+name+""+email+""+pass);
                e.preventDefault();

        }



    return(<> 
        <h2>This is Register Component</h2>
    
    <form onSubmit={handlChange}>
        <input type="text"  name="name"placeholder="Enter your name" onChange={(e)=>setName(e.target.value)}/>
        <input type="email"  name="email" placeholder="Enter your email"  onChange={(e)=>setName(e.target.value)}/>
        <input type="password" name="pass" placeholder="Enter your password"  onChange={(e)=>setName(e.target.value)}/>
        <input type="submit" value="register"/>

        <p>{name}-----{email}-----{pass}</p>
    </form>
    
    </> 
    
    )


        
}
export default Register