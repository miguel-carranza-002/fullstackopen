import { useState, useEffect } from 'react'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'
import personService from './services/persons'
import Notification from './components/Notification'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [query, setQuery] = useState('')
  const [notification, setNotification] = useState(null)
  
  // Pull data from server
  useEffect(() => {
    personService
      .getAll()
      .then(initialPersons => {
        setPersons(initialPersons)
      })
  }, [])

  // Add person to server
  const addPerson = (event) => {
    event.preventDefault()
    const existingPerson = persons.find(person => person.name === newName)
    
    if (existingPerson) {
      updateNumber(existingPerson)
    } else {
      createPerson()
    }
  }

  // addPerson helper functions
  const resetForm = () => {
    setNewName('')
    setNewNumber('')
  }
  const createPerson = () => {
    personService
      .create({ name: newName, number: newNumber})
      .then(returnedPerson => {
        setPersons(persons.concat(returnedPerson))
        showNotification(`Added ${returnedPerson.name}`, 'success')
        resetForm() 
      })
      .catch(() => {
        showNotification(`Could not add ${newName}`, 'error')
      })
  }

  const updateNumber = (existingPerson) => {
    const message = `${newName} is already added to the phonebook, replace the old number with a new one?`

    if (!window.confirm(message)) return
    personService
      .update(existingPerson.id, { ...existingPerson, number: newNumber })
      .then(returnedPerson => {
        setPersons(persons.map( person => 
          person.id === returnedPerson.id ? returnedPerson : person
        ))
        showNotification(`Updated ${returnedPerson.name}'s number to ${returnedPerson.number}`, 'success')
        resetForm()
      })
      .catch(() => {
        showNotification(`Information of ${existingPerson.name} has already been removed from the server`, 'error')
        setPersons(persons.filter(person => person.id !== existingPerson.id))
      })
  }
  
  // Delete person from server
  const deletePerson = (id, name) => {
    if (!window.confirm(`Delete ${name}?`)) return
    
    personService
      .remove(id)
      .then(() => {
        setPersons(persons.filter(person => person.id !== id))
        showNotification(`${name} has been deleted`, 'success')
      })
      .catch(() => {
        showNotification(`Information of ${name} has already been removed from the server`, 'error')
        setPersons(persons.filter(person => person.id !== id))
      })
  }

  const personsToShow = persons.filter(person => 
    person.name.toLowerCase().includes(query.toLowerCase())
  )

  const showNotification = (message, type = 'success') => {
    setNotification({message, type})
    setTimeout(()=> setNotification(null), 5000)
  }

  const handleQueryChange = (event) => {
        setQuery(event.target.value)
  }
  const handleNameChange = (event) => {
      setNewName(event.target.value)
  }
  const handleNumberChange = (event) => {
      setNewNumber(event.target.value)
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification notification={notification}/>
      <Filter query={query} onChange={handleQueryChange}/>
  
      <h2>Add a New Person</h2>
      <PersonForm
        onSubmit={addPerson}
        newName={newName}
        newNumber={newNumber}
        onNameChange={handleNameChange}
        onNumberChange={handleNumberChange}
      />
      
      <h2>Numbers</h2>

      <Persons personsToShow={personsToShow} onDelete={deletePerson}/>
    </div>
  )
}

export default App