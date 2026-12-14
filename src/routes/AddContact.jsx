import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { collection, addDoc } from 'firebase/firestore'
import db from '../db.js'

function AddContact () {
  const navigate = useNavigate()

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')

  function submitHandler (e) {
    e.preventDefault()

    const c = collection(db, 'contacts')

    addDoc(c, {
      firstName: firstName,
      lastName: lastName,
      email: email
    })
      .then(document => {
        navigate(`/contact/${document.id}`)
      })
  }

  return (
    <div>
      <h1>Add Contact</h1>

      <form onSubmit={submitHandler}>
        <label>First Name</label>
        <input
          type="text"
          value={firstName}
          onChange={e => setFirstName(e.target.value)}
          required
        />

        <label>Last Name</label>
        <input
          type="text"
          value={lastName}
          onChange={e => setLastName(e.target.value)}
          required
        />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <button type="submit">Add Contact</button>
      </form>
    </div>
  )
}

export default AddContact