import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { VendorAuthProvider } from "./context/vendorAuthContext";
import { ClientAuthProvider } from './context/clientAuthContext';
import { UnreadProvider } from "./context/unReadedMessageContext";
import App from './App.jsx'
import CssBaseline from '@mui/material/CssBaseline';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <QueryClientProvider client={new QueryClient()}>
    <ClientAuthProvider>
    <VendorAuthProvider>
      <CssBaseline />
    <App />
    </VendorAuthProvider>
    </ClientAuthProvider>
    </QueryClientProvider>
  </StrictMode>,
)