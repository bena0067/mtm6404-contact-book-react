import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { doc, getDoc, updateDoc } from 'firebase/firestore'
import db from '../db.js'

function EditContact () {
  const params = useParams()
  const navigate = useNavigate()

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')

  useEffect(() => {
    getDoc(doc(db, 'contacts', params.id))
      .then(document => {
        if (document.exists()) {
          setFirstName(document.data().firstName)
          setLastName(document.data().lastName)
          setEmail(document.data().email)
        }
      })
  }, [params.id])

  function submitHandler (e) {
    e.preventDefault()

    updateDoc(doc(db, 'contacts', params.id), {
      firstName: firstName,
      lastName: lastName,
      email: email
    })
      .then(() => {
        navigate(`/contact/${params.id}`)
      })
  }

  return (
    <div>
      <h1>Edit Contact</h1>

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

        <button type="submit">Save Changes</button>
      </form>
    </div>
  )
}

export default EditContact