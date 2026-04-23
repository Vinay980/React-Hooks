import React, { useState } from 'react'

function HookUseState() {
    const [count, setCount] = useState({
        id: 'abc',
        num: 0
    })

    function inc() {
        setCount((prev) => {
            return {
                ...prev,
                num: prev.num + 1
            }
        })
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
            <h1>{count.num}</h1>
            <button onClick={inc}>Inc</button>

        </div>
    )
}

export default HookUseState