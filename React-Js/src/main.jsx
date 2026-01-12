import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
// import Form from './components/form.jsx'
import {BrowserRouter} from 'react-router-dom'
// import App from './components/App.jsx'
import App from './App.jsx'
// import Card from './components/card.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App/>
    </BrowserRouter>
  </StrictMode>,
)
