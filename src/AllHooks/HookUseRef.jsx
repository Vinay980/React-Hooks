import React, { useEffect, useRef, useState } from 'react'

function HookUseRef() {
    const [count, setCount] = useState({
        id: 'abc',
        num: 0
    })

    // const [renders, setRenders] = useState(0)

    const countRef = useRef()

    function inc() {
        setCount((prev) => {
            return {
                ...prev,
                num: prev.num + 1
            }
        })
        // setRenders(()=>renders+1)
    }

    function dec() {
        setCount((prev) => {
            return {
                ...prev,
                num: prev.num - 1
            }
        })
    }


    return (
        <div>
            <h1>Hello, React!</h1>
            <button onClick={dec}>Dec</button>
            <h1 ref={countRef}>{count.num}</h1>
            <button onClick={inc}>Inc</button>
            <button onClick={()=>countRef.current.innerHTML='10'}>change to 10</button>
            {/* <button onClick={()=>setCount(count+1)}>Inc</button> */}
        </div>
    )
}

export default HookUseRef