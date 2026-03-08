import React from 'react'

export default function TodoForm({setValue, addTodo, value, isEdit, updateHandler}) {
  return (
    <div className='todoapp'>
        <h1>To-Do App with localStorage</h1>
        <form action="">
            <input type="text" onInput={(event)=>setValue(event.target.value)} value={value} placeholder='Add a new todo.....' />
            {isEdit === false ? <button onClick={addTodo}>Add Todo</button>:<button onClick={updateHandler}>Update Todo</button>}
        </form>
    </div>
  )
}
