import { Routes, Route } from "react-router";
import { Home } from "./pages/Home/Home";
import { Users } from "./pages/Users/Users";
import { Todos } from "./pages/Todos/Todos";
import { UserDetails } from "./pages/UserDetails/UserDetails";
import { TodoDetails } from "./pages/TodoDetails/TodoDetails";
import { NotFoundError } from "./pages/NotFoundError/NotFoundError";

function App() {
  return (
    <>
      <Routes>
        <Route index element={<Home />}/>
        <Route path="/users" element={<Users />}/>
        <Route path="/users/:id" element={<UserDetails />}/>
        <Route path="/todos" element={<Todos />}/>
        <Route path="/todos/:id" element={<TodoDetails />}/>
        <Route path="*" element={<NotFoundError />}/>
      </Routes>
    </>
  );
};

export default App;