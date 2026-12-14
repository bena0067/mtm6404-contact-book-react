import { useState, useEffect } from 'react'
import { collection, query, onSnapshot, orderBy } from 'firebase/firestore'
import { Link } from 'react-router-dom'
import db from '../db.js'

function Contacts () {
  const [contacts, setContacts] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    const q = query(collection(db, 'contacts'), orderBy('lastName'))

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = []

      snapshot.forEach((doc) => data.push({
        id: doc.id,
        firstName: doc.data().firstName,
        lastName: doc.data().lastName,
        email: doc.data().email
      }))

      setContacts(data)
    })

    return unsubscribe
  }, [])

  function searchHandler (e) {
    setSearch(e.target.value)
  }

  const filteredContacts = contacts.filter(contact =>
    `${contact.firstName} ${contact.lastName}`
      .toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <h1>Contacts</h1>

      <input
        type="search"
        placeholder="Search contacts..."
        value={search}
        onChange={searchHandler}
      />

      <div className="contacts">
        {filteredContacts.map(contact =>
          <div className="contact" key={contact.id}>
            <Link to={`/contact/${contact.id}`}>
              {contact.firstName} {contact.lastName}
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default Contacts