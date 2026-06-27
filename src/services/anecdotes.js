const urlBase = 'http://localhost:3001/anecdotes'

const getAll = async () => {
  const response = await fetch(urlBase)
  if(!response.ok) throw new Error('Failed to fetch anecdotes')
  return await response.json()
}

const createNew = async (content) => {
  const options = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json'},
    body: JSON.stringify({ content, votes: 0 })
  }
  const response = await fetch(urlBase, options)
  if (!response.ok) throw new Error('Failed to create new anecdote')
  
  return await response.json()
}

const updateNew = async (anecdote) => {
  const updateAnecdote ={
    ...anecdote,
    votes: anecdote.votes + 1
  }
  const options = {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json'},
    body: JSON.stringify(updateAnecdote)
  }

  const response = await fetch(`${urlBase}/${anecdote.id}`, options)
  if (!response.ok) throw new Error('Failed to update anecdote')
  
  return await response.json()
}

export default { getAll, createNew, updateNew }