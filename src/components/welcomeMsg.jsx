import styles from "./welcomeMsg.module.css";
import { useContext } from "react";
import { TodoItemsContext } from "../store/todo-items-store";

const WelcomeMsg = () => {
  const { todoItems } = useContext(TodoItemsContext);

  return todoItems.length === 0 && (
    <p className={styles.welcome}>Enjoy your day</p>
  );
};

export default WelcomeMsg;
