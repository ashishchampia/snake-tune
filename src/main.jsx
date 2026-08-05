import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="app-root">
      <header className="app-header">
        <h1 style={{margin:0,fontSize:'1rem'}}>Snake Tunes</h1>
      </header>
      <main className="app-main">
        <App />
      </main>
    </div>
  </StrictMode>,
)
