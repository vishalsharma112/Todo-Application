import React, { useState } from 'react'
import Form from './Form';
import Todos from './Todos';
import { Footer } from './Footer';
const MainTodo = () => {
  
const [todos,setTodos] = useState([]);
const completedTodos =todos.filter( (todo)=> todo.done).length;
const totalTodos =todos.length;

  return (
    <div>
       <Form  setTodos={setTodos} todos={todos}/>
        <Todos todos={todos} setTodos={setTodos}/>
        <Footer completedTodos={completedTodos}  totalTodos={totalTodos}/>
    </div> 
  )
}

export default MainTodo
