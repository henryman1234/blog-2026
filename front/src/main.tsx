import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {ClerkProvider} from "@clerk/clerk-react"
import  {QueryClient, QueryClientProvider} from "@tanstack/react-query"

const PUBLISHABLE_KEY  = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

const client = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: true
    }
  }
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
        <QueryClientProvider client={client}>
          <App />
        </QueryClientProvider>
    </ClerkProvider>
  </StrictMode>,
)
