import { useState } from 'react'

const Button = ({onClick, text}) => (
  <button onClick={onClick}>{text}</button>
)


const Anecdote = ({anecdote, votes}) => (
  <>
    <p>{anecdote}</p>
    <p>has {votes} votes</p>
  </>
)

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]
   
  const [selected, setSelected] = useState(0)
  const [votes, setVotes] = useState({})

  const handleNext = () => {
    setSelected(Math.floor(Math.random() * anecdotes.length))
  }

  const handleVote = () => {
    setVotes({
      ...votes,
      [selected]: (votes[selected] || 0) + 1
    })
  }

  const hasVotes = Object.keys(votes).length > 0
  const mostVoted = Object.keys(votes).reduce((best, key) => votes[key] > (votes[best] || 0) ? key : best, 0)

  return (
    <div>
      <h1>Anecdote of the day</h1>
      <Anecdote anecdote={anecdotes[selected]} votes={votes[selected] || 0} />
      <Button onClick={handleVote} text='vote' />
      <Button onClick={handleNext} text='next anecdote' />
      <br />
      <br />

      <h1>Anecdote with most votes</h1>
      {hasVotes
        ? <Anecdote anecdote={anecdotes[mostVoted]} votes={votes[mostVoted]} />
        : <p>No votes yet</p>
      }
    </div>
  )
}

export default App