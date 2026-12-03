import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <script src='socket.io/socket.io.js'></script> */}
    <App />
  </StrictMode>,
)
