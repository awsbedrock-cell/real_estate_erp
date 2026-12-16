import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { rootElement } from './lib/dom'
import './index.css'

createRoot(rootElement()).render(<StrictMode><App /></StrictMode>)
