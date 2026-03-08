import { useEffect, useState } from 'react'
import './App.css'
import FilterButtons from './components/FilterButtons'
import TodoForm from './components/todoform'
import TodoItem from './components/TodoItem'
import Total from './components/Total'

function App() {

  // states
  const [todos, newTodo] = useState(()=>{
    const saved = localStorage.getItem("lists")
    return saved ? JSON.parse(saved) : [];
  });
  const [filterItems, setFilterItems] = useState();
  const [value, setNewValue] = useState();
  const [filter, setFilter] = useState('all');
  const [isEdit, setEdit] = useState(false);
  const [itemIndex, setItemIndex] = useState(null);
  
  // first render
  useEffect(()=>{
    setFilter(filter);
    setFilterItems(todos);
    localStorage.setItem("lists",JSON.stringify(todos));
  },[todos]);
  

  // add todo handler
  const addTodoHandler = (event)=>{
    event.preventDefault();
    if(!value) return;
    const newText = [...todos,{
      id:Date.now(),
      text : value,
      isComplete:false
    }];
    newTodo(newText);
    setNewValue('');
  }

  // control with Enter
  window.addEventListener('keydown',(event)=>{
    if(event.target.key === 'Enter'){
      addTodoHandler();
    }
  })

  // delete item handler
  const deleteItemHandler = (id)=>{
    const deleted = todos.filter(item => item.id !== id);
    newTodo(deleted);
    setEdit(false);
    setNewValue('');
  }

  // filter item handler
  const filterHandler = (filter)=>{
    setFilter(filter);
    if(filter === 'all'){
      setFilterItems(todos);
    }else if(filter === 'active'){
      setFilterItems(todos.filter(item=> item.isComplete === false));
    }else if(filter === 'completed'){
      setFilterItems(todos.filter(item=> item.isComplete === true));
    }
  }

  // edit item handler
  const editHandler = (index)=>{
    setItemIndex(index);
    setEdit(true);
    setNewValue(todos[index].text);
  }

  // update button handler
  const updateHandler = (event) =>{
    event.preventDefault();
    todos[itemIndex].text = value;
    setEdit(false);
    setNewValue('');
  }

  // mark as complete item
  const completeTaskHandler = (event, index)=>{
    todos[index].isComplete = event.target.checked;
  }
  return (
    <div className='todo-app'>
      <TodoForm updateHandler = {updateHandler} isEdit ={isEdit} addTodo = {addTodoHandler} value = {value} setValue = {setNewValue}/>
      <FilterButtons filter={filter} filterHandler = {filterHandler} filterItems = {filterItems}/>
      <TodoItem itemIndex = {itemIndex} completeTaskHandler= {completeTaskHandler} edit = {editHandler} filterItems = {filterItems} deleteItemHandler = {deleteItemHandler}/>
      {todos.length !== 0 && <Total todos = {todos}/>}
    </div>
  )
}

export default App
