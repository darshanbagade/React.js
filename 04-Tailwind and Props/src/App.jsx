import './App.css'
import Card from './components/card'


function App() {
  const myobj = {
    user_id : "#234"
    } 
  return (

    <>
    <h1 className='text-[20px] mb-4 bg-green-500 text-black rounded-xl px-4 py-2'>Hello</h1>

    <Card username = "darshan" price = "300" myobj= {myobj} />
    <Card username = "rahate" price = "300" myobj= {myobj} />

    </> 
  )
}

export default App
