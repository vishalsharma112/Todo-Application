import React from 'react'
import TodoItem from './TodoItem'
import './Todos'
import styles from"./Todos.module.css";
const Todos = ({todos ,setTodos}) => 
{  
  const sortedTodos = todos.slice().sort((a,b) => Number(a.done) -Number(b.done) )  
     return (
    <div className={styles.list}>
         {
           sortedTodos.map((todo) => (
          <TodoItem  key={todo.id} todo={todo} setTodos={setTodos} todos={todos} key={todo.name}/> 
      ) )}
    </div>
  )
}

export default Todos