import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './styles/theme.css'
// import store from './store.js'
// import { Provider } from 'react-redux'
import { ThemeProvider } from "./context/ThemeContext.jsx";
import ContextProvider from "./components/ContextProvider.jsx";


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
     <ContextProvider>
        <App />
      </ContextProvider>
    </ThemeProvider>
  </StrictMode>
)
