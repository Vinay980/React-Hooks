import React, { useCallback, useEffect, useState } from 'react'


const Child = React.memo(({ handleChange, setShow }) => {
  console.log("child")
  return (
    <>
      <p>{handleChange()}</p>
      <button onClick={() => setShow((prev) => !prev)}>Changes</button>
    </>
  )
})


function HookUseCallback() {
  const [count, setCount] = useState({
    id: 'abc',
    num: 0
  })

  const [show, setShow] = useState(false)
  const handleChange = useCallback(() => {
    return count.num  * 2
  },[count])

  const [width, setWidth] = useState(window.innerWidth)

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

  useEffect(() => {
    // console.log("object");
    // setCount({num:5,id:"Hello"})
    window.addEventListener('resize', () => {
      setWidth(window.innerWidth)
    })
  }, [count])

  return (
    <div>
      <h1>Hello, React!</h1>

      <button onClick={dec}>Dec</button>
      <h1>{count.num}</h1>
      {show && <h1>{count.id}</h1>}
      <h1>{width}</h1>
      <button onClick={inc}>Inc</button>
      <Child handleChange={handleChange} setShow={setShow} />
    </div>
  )
}

export default HookUseCallback