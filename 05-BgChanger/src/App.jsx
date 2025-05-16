import { useState } from 'react'
import './App.css'

// onClick -> onClick Always require the function not the result of the function
//         -> We have to pass the function inside the onClick to pass and parameter in it


function App() {
  const [color, setColor] = useState("#000")
  return (
    <>
    <div className="w-full h-screen duration-200"
      style={{ backgroundColor : color }}
    >
        <div className="flex fixed left-4 top-20 align-center justify-center text-red-400">
            <div className="flex flex-col px-1 py-4 shadow-xl/30 shadow-white  rounded-lg gap-4 bg-blue-300">
                <button className='text-white font-bold m-2 p-2  rounded-lg bg-black pointer border-white '
                onClick={()=>setColor("black")}
                >Black</button>
                <button className='text-black font-bold m-2 p-2  rounded-lg bg-white pointer'
                onClick={()=>setColor("White")}
                >White</button>
                <button className='text-white font-bold m-2 p-2  rounded-lg bg-red-500 pointer'
                onClick={()=>setColor("red")}
                >Red</button>
                <button className='text-white font-bold m-2 p-2  rounded-lg bg-green-500 pointer'
                onClick={()=>setColor("green")}
                >Green</button>
                <button className='text-white font-bold m-2 p-2  rounded-lg bg-purple-500 pointer'
                onClick={()=>setColor("purple")}
                >Purple</button>
                <button className='text-black font-bold m-2 p-2  rounded-lg bg-yellow-300 pointer'
                onClick={()=>setColor("yellow")}
                >Yellow</button>
                <button className='text-black font-bold m-2 p-2  rounded-lg bg-fuchsia-400 pointer'
                onClick={()=>setColor("magenta")}
                >Magenta</button>
            </div>
            
        </div>        
    </div>
      
    </>
  )
}

export default App