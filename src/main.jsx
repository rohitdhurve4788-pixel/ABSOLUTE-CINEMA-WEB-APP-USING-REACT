import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Toaster } from "react-hot-toast";
import { BrowserRouter } from 'react-router-dom'
import Favouritecontext, { Favouriteprovider } from './assets/components/Favouritecontext.jsx';
createRoot(document.getElementById('root')).render(
  <>
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: "#232041",
          color: "#fff",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: "12px",
        },
      }}
    />
    <Favouriteprovider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Favouriteprovider>
  </>
)
