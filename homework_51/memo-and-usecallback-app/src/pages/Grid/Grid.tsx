import { useCallback, useState } from "react";
import { Cell, MemoCell } from "../../components/Cell/Cell";
import styles from "./Grid.module.scss";

const GRID_SIZE = 15;
const COLORS = ["#e5e7eb", "#fca5a5", "#fcd34d", "#86efac", "#93c5fd"];

const getNextColor = (color: string): string =>
  COLORS[(COLORS.indexOf(color) + 1) % COLORS.length];

const createCells = (): string[] =>
  Array<string>(GRID_SIZE * GRID_SIZE).fill(COLORS[0]);

export const Grid = () => {
  const [cells, setCells] = useState<string[]>(createCells);
  const [isOptimized, setIsOptimized] = useState(true);

  const handlePaintStable = useCallback((index: number) => {
    setCells((prev) =>
      prev.map((color, i) => (i === index ? getNextColor(color) : color)),
    );
  }, []);

  const handlePaintPlain = (index: number) => {
    setCells((prev) =>
      prev.map((color, i) => (i === index ? getNextColor(color) : color)),
    );
  };

  return (
    <section className={styles.demo}>
      <h2>Color grid</h2>
      <p className={styles.hint}>
        Click a cell to change its color. The number in each cell is its render
        count.
      </p>

      <div className={styles.controls}>
        <label>
          <input
            type="checkbox"
            checked={isOptimized}
            onChange={(event) => setIsOptimized(event.target.checked)}
          />{" "}
          memo + useCallback
        </label>
        <button type="button" onClick={() => setCells(createCells())}>
          Reset colors
        </button>
      </div>

      <div className={styles.grid}>
        {cells.map((color, index) =>
          isOptimized ? (
            <MemoCell
              key={`memo-${index}`}
              index={index}
              color={color}
              onPaint={handlePaintStable}
            />
          ) : (
            <Cell
              key={`plain-${index}`}
              index={index}
              color={color}
              onPaint={handlePaintPlain}
            />
          ),
        )}
      </div>
    </section>
  );
};
