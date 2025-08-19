import type { FC } from "react";

import { Card } from "../Card/Card";
import { TitleEditor } from "../../utils/TitleEditor/TitleEditor";
import type { ColumnProps } from "../../shared/api/types";

import styles from "./Column.module.css";
import { addCard, updateColumnTitle } from "../../app/reducers/boardSlice";
import { useAppSelector } from "../../app/hooks/useAppSelector";

export const Column: FC<ColumnProps> = ({
  id,
  title,
  cards,
  onSelectCard
}) => {
  const user = useAppSelector(state => state.user.currentUser);

  const handleChangeTitle = (newTitle: string) =>
    updateColumnTitle({ columnId: id, newTitle });

  return (
    <div className={styles.column}>
      <div className={styles.column__header}>
        <TitleEditor currentText={title} handleUpdate={handleChangeTitle} />
      </div>
      <div className={styles.column__body}>
        {cards.map((card) => (
          <Card key={card.id} card={card} onClick={onSelectCard} />
        ))}
      </div>
      <div className={styles.column__footer}>
        <button
          className={styles.column__footer_btn}
          onClick={() => addCard({ columnId: id , user})}
        >
          + Add another card
        </button>
      </div>
    </div>
  );
};
