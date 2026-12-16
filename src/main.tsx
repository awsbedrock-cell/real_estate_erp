import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { rootElement } from './lib/dom'
import { hydrateLive } from './platform/live'
import './index.css'

void hydrateLive().finally(() => createRoot(rootElement()).render(<StrictMode><App /></StrictMode>))
