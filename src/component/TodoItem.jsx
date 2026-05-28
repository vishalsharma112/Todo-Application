import { toast } from "react-toastify";
import "./TodoItem.css";

const TodoItem = ({ todo, todos, setTodos }) => {
  console.log(" todos is : ", todo);

  function completeHandler(id) {
    const updatedTodos = todos.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          done: !item.done,
        };
      }
      return item;
    });
    setTodos(updatedTodos);
  }
  function deleteHandler(todo) {
    if (todo.done !== true) {
      const updatedTodos = todos.map((item) => {
        if (item.id === todo.id) {
          return {
            ...item,
            done: true,
          };
        }
        return item;
      });
      console.log("updated ", updatedTodos);
      setTodos(updatedTodos);
      toast.success("Todo Completed Sucessfully..");
    } else {
      toast.warning("Todo Already Completed..");
    }
  }

  return (
    <div className="todo">
      <div className="todo_container">
        <span
          onClick={() => completeHandler(todo.id)}
          className={todo.done ? "line_completed" : ""}
        >
          {todo.name}
        </span>

        <button
          style={{ cursor: "pointer" }}
          className="delete_button"
          onClick={() => {
            deleteHandler(todo);
          }}
        >
          x
        </button>
      </div>
      <hr className="todo_line" />
    </div>
  );
};

export default TodoItem;
