import { useEffect, useRef } from "react";
import styles from "./Counter.module.scss";

export const Counter = () => {
  const spanRef = useRef<HTMLSpanElement>(null);
  const countRef = useRef(0);

  useEffect(() => {
    countRef.current += 1;

    if (spanRef.current) {
      spanRef.current.textContent = String(countRef.current);
    }
  });

  return (
    <span ref={spanRef} className={styles.counter}>
      0
    </span>
  );
};
