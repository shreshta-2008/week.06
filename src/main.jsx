import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' // Your global magical theme
import App from './App.jsx' // Your Smart Container

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)