import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';
import {store} from './Store/store.js'
import { Provider } from 'react-redux';
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import 'bootstrap/dist/css/bootstrap.min.css';
import App from './App.jsx'
import './index.css'

const queryClient = new QueryClient()
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <App />
      </Provider>
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>,
)
