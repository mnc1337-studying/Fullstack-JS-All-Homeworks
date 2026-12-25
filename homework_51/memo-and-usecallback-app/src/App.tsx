import { Navigate, Route, Routes } from "react-router";
import { Navbar } from "./components/Navbar/Navbar";
import { Cards } from "./pages/Cards/Cards";
import { Grid } from "./pages/Grid/Grid";
import styles from "./App.module.scss";

const App = () => {
  return (
    <>
      <Navbar />
      <main className={styles.app}>
        <h1>memo and useCallback demo</h1>
        <Routes>
          <Route path="/" element={<Cards />} />
          <Route path="/grid" element={<Grid />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
};

export default App;
