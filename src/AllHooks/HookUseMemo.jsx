import React, { useEffect, useMemo, useState } from 'react'





function HookUseMemo() {
  const [count, setCount] = useState({
    id: 'abc',
    num: 0
  })

  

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

  const [first, setFirst] = useState(false)

  const handleChange = useMemo(() => {

    for (let i = 0; i < 10000000000000; i++)

      return count.num * 2
  }, [count]
  )

  return (
    <div>
      <h1>Hello, React!</h1>

      <button onClick={dec}>Dec</button>
      <h1>{count.num}</h1>
      {first && <h1>{count.id}</h1>}
      <h1>{width}</h1>
      <button onClick={inc}>Inc</button>
      <p>{handleChange}</p>
      <button onClick={() => setFirst((prev) => !prev)}>show changes</button>
    </div>
  )
}

export default HookUseMemo