
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles/global.css'

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('motion')
}

createRoot(document.getElementById('root')).render(<App />)
