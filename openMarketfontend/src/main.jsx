import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { VendorAuthProvider } from "./context/vendorAuthContext";
import { ClientAuthProvider } from './context/clientAuthContext';
import App from './App.jsx'
import CssBaseline from '@mui/material/CssBaseline';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClientAuthProvider>
    <VendorAuthProvider>
      <CssBaseline />
    <App />
    </VendorAuthProvider>
    </ClientAuthProvider>
  </StrictMode>,
)
