import { memo } from "react";
import type { CardItem } from "../../types";
import { Counter } from "../Counter/Counter";
import styles from "./Card.module.scss";

interface CardProps {
  card: CardItem;
  onLike: (id: number) => void;
  onDelete: (id: number) => void;
}

export const Card = ({ card, onLike, onDelete }: CardProps) => {
  return (
    <li className={styles.card}>
      <h3 className={styles.title}>{card.title}</h3>
      <p className={styles.renders}>
        Renders: <Counter />
      </p>
      <div className={styles.actions}>
        <button type="button" onClick={() => onLike(card.id)}>
          ♥ {card.likes}
        </button>
        <button type="button" onClick={() => onDelete(card.id)}>
          Delete
        </button>
      </div>
    </li>
  );
};

export const MemoCard = memo(Card);
