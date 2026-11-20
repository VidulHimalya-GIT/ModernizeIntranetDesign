import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <p className="concept-banner" role="note">
      Student design concept, not the official IIT intranet. Do not enter real login details.
    </p>
    <App />
  </React.StrictMode>,
)
