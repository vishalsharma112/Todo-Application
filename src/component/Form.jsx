import { toast } from 'react-toastify';
import './Form.css'
import { useEffect, useState } from 'react';

const Form = ({ todos, setTodos }) => {
    const [itemId,setItemId ]= useState(1);

    function formHandler(e) {
        e.preventDefault();
        if(todo.name.trim() == ""){
            toast.error("Enter Valid Todo..")
        }

        if (todo.name.trim() != "") {
            setTodos([...todos, todo]);
            setItemId(itemId+1);
            setTodo({ name: "", done: false ,id:itemId});
            toast.success("Todo Added Successfully");            
        }
    }

    const [todo, setTodo] = useState({ name: "", done: false,id:itemId });

    useEffect(()=>{

    },[todos,itemId])

    return (
        <div>
            <form action="sumbit" className='todoform' onSubmit={(e) => formHandler(e)}>
                <div className='todo_form_div'>
                    <input type="text" placeholder='Enter to add.....'
                        className='todo_input' value={todo.name}
                        onChange={(e) => setTodo({ name: e.target.value, done: false ,id:itemId})} />
                    <button className='todo_button'>Add</button>
                </div>
            </form>
        </div>
    )
}

export default Form