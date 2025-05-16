import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Darshan from './darshan.jsx'

function MyApp(){
 return ( <h1>
    Hello, Darshan Bagade !!
  </h1>)
  //this element get convertedinto trree structure by vite
}

const reactElement = {
  type: 'a',
  props :{
    href : "https://google.com",
    target : "_target"
  },
  childres : "Click to Visit Google"
}

const anotherElement = <h1>Hello, Chai </h1>

const anotherElementByReact = React.createElement(
  'a',
  {href : "https://google.com", target : "_blank"},
  "Google.com",

)
createRoot(document.getElementById('root')).render(
  // <>
  // <Darshan />
  // <App/>
  // </>


  // MyApp()
  // anotherElement  // will render
  // reactElement //-->will not render, because React has different variables in its syntax 

  anotherElementByReact

)
