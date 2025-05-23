import { useCallback, useState, useEffect, useRef } from 'react'


function App() {
  let [length, setLength] = useState(6);
  let [numberAllowed, setNumberAllowed] = useState(false)
  let [characterAllowed, setCharacterAllowed] = useState(false);
  let [password, setPassword] = useState("");
  
  //useCallback - remember the references/dependencies which we pass to the function
  const passwordGenerator = useCallback( () => {
      let pass = ""
      let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXTYZ";
      
      if(numberAllowed){
        str += "0123456789"
      }  
      if(characterAllowed){
        str += "!@#$%^&*()_-+=`<>'.,~/:;{}[]\/"
      }
      
        for(let i = 0 ; i< length ; i++){
          const charIndex = Math.floor(Math.random() * str.length) 
          pass += str.charAt(charIndex);
        }
        setPassword(pass);
      
    }, [length, numberAllowed, characterAllowed, setPassword]
  )

  //hook useref : use to select the particular password area in this project

  const passwordRef = useRef(null)
  const copyPasswordToClipboard = useCallback( () => {
    passwordRef.current.select()
    passwordRef.current.setSelectionRange(0, password.length)
    window.navigator.clipboard.writeText(password)
  }, [password])


  //useEffect : this hook will generator when pages reloads or any given dependencies get changed
  useEffect( () => {
    passwordGenerator()
  } , [length, numberAllowed, characterAllowed, passwordGenerator])

  return(
    <> 
    <h1 className="text-white text-center text-4xl font-mono">Password Generator</h1>
    <div className="w-full  max-w-md mx-auto text-white flex flex-col items-center py-4 my-6 bg-gray-800 rounded-lg shadow-md shadow-amber-500">

      <div className='flex justify-center w-sm  '>
        <input
        type="text" 
        value={password}
        className='w-full outline-none py-1 px-8 bg-gray-200 rounded-l-lg text-black'
        placeholder='Password'
        ref ={passwordRef}   //Use to set the reference of the useRef()
        />
        <button
          className='px-5 py-1 outline-none bg-amber-500 rounded-r-md font-bold cursor-pointer hover:bg-amber-600 active:bg-amber-700'  
          onClick={copyPasswordToClipboard}   
        >Copy</button>
      </div>
    
      <div className="flex text-sm gap-x-2 my-5">
        <div className="flex items-center gap-x-1">
          <input type='range'
            min={6}
            max={100}
            value={length}
            className='pointer-cursor'
            onChange={(e) => {setLength(e.target.value)}}
          />
          <label htmlFor="">Length : {length}</label>

          <input 
              type="checkbox" 
              defaultChecked = {numberAllowed} 
              id="numberInput" 
              onChange={() => {
                  setNumberAllowed( (prev) => !prev);
              }}
              className='ml-4'
              />
              <label htmlFor="numberInput">Number</label>

          <input 
              type="checkbox" 
              defaultChecked = {characterAllowed} 
              id="characterInput" 
              onChange={() => {
                  setCharacterAllowed( (prev) => !prev);
              }}
              className='ml-4'
              />
              <label htmlFor="characterInput">Character</label>
        </div>
      </div>
    </div>



    </>
  )
}

export default App
