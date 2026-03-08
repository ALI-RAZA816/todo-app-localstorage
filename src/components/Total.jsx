import React from 'react'

export default function Total({todos}) {
  return (
    <div className='total'>
      <span>Total Item:{todos.length}</span>
    </div>
  )
}
