import { increment, decrement, reset } from "./app/slices/counterSlice";
import { useDispatch, useSelector } from "react-redux";
import styles from "./App.module.scss";

function App() {
  const dispatch = useDispatch();
  const counter = useSelector(state => state.counter);

  const handleIncrement = (value) => {
    dispatch(increment(value));
  }

  const handleDecrement = (value) => {
    dispatch(decrement(value));
  }

  const handleReset = () => {
    dispatch(reset());
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Counter</h1>
        <p className={styles.value}>{counter.value}</p>
        <div className={styles.buttons}>
          <button
            className={`${styles.button} ${styles.decrement}`}
            onClick={() => handleDecrement(5)}
          >
            -5
          </button>
          <button
            className={`${styles.button} ${styles.decrement}`}
            onClick={() => handleDecrement(1)}
          >
            -1
          </button>
          <button
            className={`${styles.button} ${styles.reset}`}
            onClick={handleReset}
          >
            Reset
          </button>
          <button
            className={`${styles.button} ${styles.increment}`}
            onClick={() => handleIncrement(1)}
          >
            +1
          </button>
          <button
            className={`${styles.button} ${styles.increment}`}
            onClick={() => handleIncrement(5)}
          >
            +5
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;