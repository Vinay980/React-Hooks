import React, { createContext, useState } from 'react'

export const hookDemo = createContext()

const Context = ({ children }) => {
    const [count, setCount] = useState({
        id: 'abc',
        num: 0
    })
    return (
        <hookDemo.Provider value={{ count, setCount }}>
            {children}
        </hookDemo.Provider>
    )
}

export default Context