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
  colors: {
    ink: '#35223a',
    muted: '#817087',
    faint: '#a092a3',
    rose: '#dc6689',
    blush: '#f6edf5',
    line: '#eee7ef',
    canvas: '#fbf8fb',
    plum: '#1d1322',
  },
  shadows: {
    card: '0 12px 35px rgba(86, 52, 91, .08)',
    lifted: '0 24px 70px rgba(86, 52, 91, .16)',
  },
  styles: {
    global: {
      body: { bg: 'canvas', color: 'ink' },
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
