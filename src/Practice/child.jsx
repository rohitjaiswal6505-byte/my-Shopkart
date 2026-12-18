  import React from "react";
  function Child({name}){

    console.log("Redaring child component......")
    return(<>
    
     <h3>Hello,{name}</h3>
    </>)
}
export default React.memo(Child);