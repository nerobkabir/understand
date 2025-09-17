

import { useState } from 'react';
import './App.css'
import Value from './value';

function App() {
  
  const [count, value] = useState(0)
  const press = () => {
    
    value(count + 1)
  }
  // const click_button = (value) => {
  //   const ans = value + 10;
  //   alert("This page have no text "+ ans)
  // }

  return (
    <>
      <h1>Understand react core concept</h1>

      {/* <button onClick={() => click_button(50)}>Click here</button>
      <h1>hellow</h1> */}

      <p>Count : {count}</p>
      <button onClick={press} >Click here</button>

      <Value></Value>
  
      
    </>
  )
}

export default App
