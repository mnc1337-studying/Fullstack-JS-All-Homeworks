import { Routes, Route } from "react-router";
import { Home } from "./pages/Home.jsx"
import { Todos } from "./pages/Todos.jsx";


const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/todos" element={<Todos />} />
      </Routes>
    </>
  );
};

export default App;