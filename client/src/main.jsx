import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ChakraProvider, extendTheme } from '@chakra-ui/react'
import './index.css'
import App from './App.jsx'

const theme = extendTheme({
  fonts: {
    heading: "'Manrope', system-ui, sans-serif",
    body: "'DM Sans', system-ui, sans-serif",
  },
  styles: {
    global: {
      body: { bg: '#fbf8fb' },
    },
  },
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ChakraProvider theme={theme}>
      <App />
    </ChakraProvider>
  </StrictMode>,
)
