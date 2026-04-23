import React from 'react'
import HookUseState from './AllHooks/HookUseState'
import HookUseEffect from './AllHooks/HookUseEffect'
import HookUseMemo from './AllHooks/HookUseMemo'
import HookUseCallback from './AllHooks/HookUseCallback'
import HookUseRef from './AllHooks/HookUseRef'
import HookUseContext from './AllHooks/HookUseContext'
import HookUseReducer from './AllHooks/HookUseReducer'
import UseFetchAPI from './AllHooks/UseFetchAPI'

function App() {

  const { data, error, loading } = UseFetchAPI('https://jsonplaceholder.typicode.com/users')
  console.log(data);

  if(error) return <p>Error...!</p>
  if(loading) return <p>Loading...</p>

  return (
    <div>
      {/* <HookUseState/> */}
      {/* <HookUseEffect/> */}
      {/* <HookUseMemo/> */}
      {/* <HookUseCallback/> */}
      {/* <HookUseRef/> */}
      {/* <HookUseContext/> */}
      {/* <HookUseReducer /> */}

      <ul>
        {data.map((item)=>{
          <li>{item.name}</li>
        })}
      </ul>
    </div>
  )
}

export default App