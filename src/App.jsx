import { Outlet, NavLink } from 'react-router-dom'
import './App.css'

function App () {
  return (
    <div className="app">
      <h1>Contact Book</h1>

      <nav>
        <NavLink to="/">Contacts</NavLink>
        <NavLink to="/add">Add Contact</NavLink>
      </nav>

      <Outlet />
    </div>
  )
}

export default App