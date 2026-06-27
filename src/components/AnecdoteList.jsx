import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { updAnecdote, initializeAnecdote } from '../reducers/anecdoteReducer.js'
import { showNotification } from '../reducers/notificationReducer.js'

const AnecdoteList = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(initializeAnecdote())
  }, [dispatch])

  const anecdotes = useSelector(state => {
    if(!state.filter) return state.anecdotes
    return state.anecdotes.filter(a => a.content.toLowerCase().includes(state.filter))
  })

  const handle = async (anecdote) => {
    dispatch(updAnecdote(anecdote))
    dispatch(showNotification(`You voted '${anecdote.content}'`, 5))
  }

  return (
    <>
      {[...anecdotes].sort((a, b) => b.votes - a.votes).map(anecdote => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handle(anecdote)}>vote</button>
          </div>
        </div>
      ))}
    </>
  )
}

export default AnecdoteList