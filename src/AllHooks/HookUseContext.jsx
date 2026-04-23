import React, { useContext, useState } from 'react'
import { hookDemo } from '../Context'

const HookUseContext = () => {
    //   const [count, setCount] = useState({
    //       id: 'abc',
    //       num: 0
    //   })

      const {count,setCount} = useContext(hookDemo)
  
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

export default HookUseContext