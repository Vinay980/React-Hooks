import React, { useReducer } from 'react'

const HookUseReducer = () => {

    const countReducer = (state,action) => { 
        switch (action.type) {
            case "add":
                return state+1
            case "subs":
                return state-1
        
            default:
                return state
        }
    }

    const [state, dispatch] = useReducer(countReducer,0)


    return (
        <div>
            <h1>Hello, React!</h1>
            <button onClick={()=> dispatch({type:"subs"})}>Dec</button>
            <h1>{state}</h1>
            <button onClick={()=>dispatch({type:"add"})} >Inc</button>
        </div>
    )

}

export default HookUseReducer