import type { FC } from "react";

import { Card } from "../Card/Card";
import { TitleEditor } from "../../utils/TitleEditor/TitleEditor";
import { addCard, updateColumnTitle } from "../../store/ducks/board/actions";
import { useAppSelector } from "../../store/store";
import { useAppDispatch } from "../../store/store";
import type { ICard } from "../../shared/api/types";

import styles from "./Column.module.css";

export interface ColumnProps {
  id: string;
  title: string;
  cards: ICard[];
  onSelectCard: (card: ICard) => void;
}

export const Column: FC<ColumnProps> = ({ id, title, cards, onSelectCard }) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.currentUser);

  const handleChangeTitle = (newTitle: string) =>
    dispatch(updateColumnTitle({ columnId: id, newTitle }));

  return (
    <div className={styles.column}>
      <div className={styles.column__header}>
        <TitleEditor currentText={title} onUpdate={handleChangeTitle} />
      </div>
      <div className={styles.column__body}>
        {cards.map((card) => (
          <Card key={card.id} card={card} onClick={onSelectCard} />
        ))}
      </div>
      <div className={styles.column__footer}>
        <button
          className={styles.column__footer_btn}
          onClick={() => dispatch(addCard({ columnId: id, user }))}
        >
          + Add another card
        </button>
      </div>
    </div>
  );
};
