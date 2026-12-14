import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import Contacts from './routes/Contacts'
import Contact from './routes/Contact'
import AddContact from './routes/AddContact'
import EditContact from './routes/EditContact'
import './index.css'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { path: '/', element: <Contacts /> },
      { path: '/contact/:id', element: <Contact /> },
      { path: '/add', element: <AddContact /> },
      { path: '/edit/:id', element: <EditContact /> }
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)