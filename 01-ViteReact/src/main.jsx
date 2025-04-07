import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Darshan from './darshan.jsx'
createRoot(document.getElementById('root')).render(
  <>
  <Darshan />
  <App/>
  </>
)
