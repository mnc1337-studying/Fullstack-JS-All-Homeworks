import { memo } from "react";
import { Counter } from "../Counter/Counter";
import styles from "./Cell.module.scss";

interface CellProps {
  index: number;
  color: string;
  onPaint: (index: number) => void;
}

export const Cell = ({ index, color, onPaint }: CellProps) => {
  return (
    <button
      type="button"
      className={styles.cell}
      style={{ backgroundColor: color }}
      onClick={() => onPaint(index)}
    >
      <Counter />
    </button>
  );
};

export const MemoCell = memo(Cell);
