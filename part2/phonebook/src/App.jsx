import { useState, useEffect } from 'react'
import Filter from './Filter'
import PersonForm from './PersonForm'
import Persons from './Persons'
import personService from './services/persons'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [query, setQuery] = useState('')
  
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
        resetForm() 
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
        resetForm()
      })
  }
  
  // Delete person from server
  const deletePerson = (id, name) => {
    if (!window.confirm(`Delete ${name}?`)) return
    
    personService
      .remove(id)
      .then(() => setPersons(persons.filter(person => person.id !== id)))
  }

  const personsToShow = persons.filter(person => 
    person.name.toLowerCase().includes(query.toLowerCase())
  )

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