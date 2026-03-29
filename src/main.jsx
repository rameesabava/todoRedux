import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './bootstrap.min.css'
import { Provider } from 'react-redux'
import todoStore from './redux/todoStore.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={todoStore}>
      <App />
    </Provider>
  </StrictMode>,
)
