import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import NavbarComp from './navbar'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NavbarComp/>
  </StrictMode>,
)
