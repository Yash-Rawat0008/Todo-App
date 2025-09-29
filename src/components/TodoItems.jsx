import TodoItem from "./TodoItem";
import { useContext } from "react";
import { TodoItemsContext } from "../store/todo-items-store";

const TodoItems = () => {
  const { todoItems } = useContext(TodoItemsContext);

  return (
    <div className="item-container">
      {todoItems.map((item, index) => (
        <TodoItem
          key={index}
          todoName={item.Name}
          todoDate={item.DueDate}
        />
      ))}
    </div>
  );
};

export default TodoItems;
