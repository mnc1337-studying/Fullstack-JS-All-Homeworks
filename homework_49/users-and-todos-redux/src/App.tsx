import { Route, Routes } from 'react-router';
import { Navbar } from './components/Navbar/Navbar';
import { Home } from './pages/Home/Home';
import { Todos } from './pages/Todos/Todos';
import { Users } from './pages/Users/Users';
import { NotFound } from './pages/NotFound/NotFound';

export function App() {
  return (
    <>
      <Navbar />
      <main style={{ padding: 20 }}>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/todos" element={<Todos />} />
          <Route path="/users" element={<Users />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}