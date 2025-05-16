import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  
  // let counter = 15;

  // if we want to change the same variable from multiple places ,
  // Hook : 'useState' helps to change for every place 
  //React helps to handle UI functionalities

  let [counter, setCounter] = useState(0)

  const addValue =  () =>{

    // counter <  20 ? counter  = setCounter(counter + 1 ) : 
    // setCounter(counter + 1)
    // setCounter(counter + 1)
    // setCounter(counter + 1)
    setCounter(counter => counter+ 1)
    setCounter(counter => counter+ 1)
    setCounter(counter => counter+ 1)
    setCounter(counter => counter+ 1)

    console.log("Clicked : ",counter)
  }

  const removeValue = () =>{
    if(counter > 0){
      setCounter(counter-1)
    }
  }



  return (
    <>
      <h1>Chai Aur React</h1>
      <h2>counter : {counter}</h2>
      
      <button
      onClick={addValue}
      >Add Value : {counter}</button> <br /><br />

      <button
      onClick={removeValue}
      >Remove Value : {counter}</button>
    </>
  )
}

export default App
