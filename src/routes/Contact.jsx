import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { doc, getDoc, deleteDoc } from 'firebase/firestore'
import db from '../db.js'

function Contact () {
  const params = useParams()
  const navigate = useNavigate()

  const [contact, setContact] = useState({
    firstName: '',
    lastName: '',
    email: ''
  })

  useEffect(() => {
    getDoc(doc(db, 'contacts', params.id))
      .then(document => {
        if (document.exists()) {
          setContact(document.data())
        }
      })
  }, [params.id])

  function deleteHandler () {
  if (window.confirm('Are you sure you want to delete this contact?')) {
    deleteDoc(doc(db, 'contacts', params.id))
      .then(() => {
        navigate('/')
      })
  }
}

  return (
    <div className="contact-actions">
  <Link className="edit-button" to={`/edit/${params.id}`}>
    Edit Contact
  </Link>

  <button className="delete-button" onClick={deleteHandler}>
    Delete Contact
  </button>
</div>
  )
}

export default Contact