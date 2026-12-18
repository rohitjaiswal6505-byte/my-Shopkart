import { useReducer } from "react";
function Counter_useReducer()
{
    const initialsate=0
    function reducer(state, action)
    {
          
        switch(action.type)
        {
            case "INCREMENT":
                return state+1;
            case "DECERMENT":
                return state-1;
            case "RESET":
                return 0;
            default :
              return state;
        }
    }

    const [count, dispatch, ]=useReducer(reducer,initialsate);
    return (<div>
          <h2>Count:{count}</h2>
           
           <button onClick={()=>dispatch({type: "INCREMENT"})}>Increment</button>
                      <button onClick={()=>dispatch({type: "DECERMENT"})}>decrement</button>
                                 <button onClick={()=>dispatch({type: "RESET"})}>reset</button>
    </div>)

}
export default Counter_useReducer;

