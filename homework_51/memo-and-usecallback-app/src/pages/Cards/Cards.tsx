import { useCallback, useState } from "react";
import type { CardItem, CardMode } from "../../types";
import { Card, MemoCard } from "../../components/Card/Card";
import styles from "./Cards.module.scss";

const createCards = (): CardItem[] =>
  Array.from({ length: 30 }, (_, index) => ({
    id: index + 1,
    title: `Card #${index + 1}`,
    likes: 0,
  }));

export const Cards = () => {
  const [cards, setCards] = useState<CardItem[]>(createCards);
  const [mode, setMode] = useState<CardMode>("memo-callback");
  const [note, setNote] = useState("");

  const handleLikeStable = useCallback((id: number) => {
    setCards((prev) =>
      prev.map((card) =>
        card.id === id ? { ...card, likes: card.likes + 1 } : card,
      ),
    );
  }, []);

  const handleDeleteStable = useCallback((id: number) => {
    setCards((prev) => prev.filter((card) => card.id !== id));
  }, []);

  const handleLikePlain = (id: number) => {
    setCards((prev) =>
      prev.map((card) =>
        card.id === id ? { ...card, likes: card.likes + 1 } : card,
      ),
    );
  };

  const handleDeletePlain = (id: number) => {
    setCards((prev) => prev.filter((card) => card.id !== id));
  };

  return (
    <section className={styles.demo}>
      <h2>Cards with likes</h2>
      <p className={styles.hint}>
        Click a like button or type in the field and watch the render counters.
      </p>

      <div className={styles.controls}>
        <select
          value={mode}
          onChange={(event) => setMode(event.target.value as CardMode)}
        >
          <option value="none">No optimization</option>
          <option value="memo">memo only</option>
          <option value="memo-callback">memo + useCallback</option>
        </select>
        <input
          type="text"
          value={note}
          placeholder="Type to re-render the parent"
          onChange={(event) => setNote(event.target.value)}
        />
        <button type="button" onClick={() => setCards(createCards())}>
          Reset cards
        </button>
      </div>

      <ul className={styles.cards}>
        {cards.map((card) => {
          const key = `${mode}-${card.id}`;

          if (mode === "none") {
            return (
              <Card
                key={key}
                card={card}
                onLike={handleLikePlain}
                onDelete={handleDeletePlain}
              />
            );
          }

          if (mode === "memo") {
            return (
              <MemoCard
                key={key}
                card={card}
                onLike={handleLikePlain}
                onDelete={handleDeletePlain}
              />
            );
          }

          return (
            <MemoCard
              key={key}
              card={card}
              onLike={handleLikeStable}
              onDelete={handleDeleteStable}
            />
          );
        })}
      </ul>
    </section>
  );
};
