import { useState, useEffect } from "react";
import { Todo } from "../components/Todo/Todo.jsx";
import "../components/Todo/Todo.scss";
import { AppLink } from "../components/AppLink/AppLink.jsx";


export const Todos = () => {
  const fetchURL = "https://6ad75f9395e98f36aef25cbb.mockapi.io/todos/";
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getTodos = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(fetchURL);
        if (!response.ok) {
          throw new Error(`Response is not OK - it returned ${response.status} (${response.statusText})!`);
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("Expected an array of todos from the server!");
        }

        setTodos(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    getTodos();
  }, [fetchURL])

  return (
    <>
      <h1>Todos</h1>
      <h2>URL: <a href={fetchURL}>{fetchURL}</a></h2>

      {isLoading && <p>Loading...</p>}

      {(!isLoading && !error && todos.length === 0) && <p>There is no one todo to fetch</p>}

      {(!isLoading && error) && <p>Fetch error: {error}</p>}

      {(!isLoading && !error) && (
        <ul className="todos">
          {todos.map(todo => {
            return <Todo key={todo.id} title={todo.title} finished={todo.finished} creation_day={todo.creation_day} />;
          })}
        </ul>
      )}

      <AppLink to="/">Return to main page</AppLink>
    </>
  );
}