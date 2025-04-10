import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [color, setColor] = useState("#212121")
  return (
    <>
    <div className="w-full h-screen duration-200"
      style={{ backgroundColor : color }}
    ></div>

      <div className=" fixed flex flex-wrap justify-center bottom-12 inset-x-0">
        <div  className="  flex flex-wrap justify-center bottom-12 px-2 gap-4 bg-[#212121] py-2  rounded-lg" >
              <button
              onClick={() => setColor("red")}
              className="px-4 rounded-lg rounded"
              style={{backgroundColor : "red"}}
              >
              red
              </button>
              
              <button
              onClick={() => setColor("blue")}
              className="px-4 rounded-lg rounded"
              style={{backgroundColor : "blue"}}
              >
              blue
              </button>

              <button
              onClick={() => setColor("teal")}
              className="px-4 rounded-lg rounded"
              style={{backgroundColor : "teal"}}
              >
              teal
              </button>

              <button
              onClick={() => setColor("pink")}
              className="px-4 rounded-lg rounded"
              style={{backgroundColor : "pink"}}
              >
              pink
              </button>

              <button
              onClick={() => setColor("grey")}
              className="px-4 rounded-lg rounded"
              style={{backgroundColor : "grey"}}
              >
              grey
              </button>

              <button
              onClick={() => setColor("indigo")}
              className="px-4 rounded-lg rounded"
              style={{backgroundColor : "indigo"}}
              >
              indigo
              </button>

              <button
              onClick={() => setColor("olive")}
              className="px-4 rounded-lg rounded"
              style={{backgroundColor : "olive"}}
              >
              olive
              </button>
        </div>
  
      </div>
      
    </>
  )
}

export default App
