import { Route, Routes } from "react-router";
import { CharactersPage } from "./pages/CharactersPage/CharactersPage";
import { CharacterPage } from "./pages/CharacterPage/CharacterPage";
import { NotFound } from "./components/NotFound/NotFound";
import { Navbar } from "./components/Navbar/Navbar";
import styles from "./App.module.scss";

function App() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<CharactersPage />} />
          <Route path="/character/:id" element={<CharacterPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
