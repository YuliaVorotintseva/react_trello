import type { FC } from "react";

import { Card } from "../Card/Card";
import { TitleEditor } from "../../utils/TitleEditor/TitleEditor";
import type { ColumnProps } from "../../shared/api/types";

import styles from "./Column.module.css";

export const Column: FC<ColumnProps> = ({
  id,
  title,
  cards,
  onChangeColumnTitle,
  onAddCard,
  onSelectCard,
}) => {
  const handleChangeTitle = (newTitle: string) =>
    onChangeColumnTitle(id, newTitle);

  return (
    <div className={styles.column}>
      <div className={styles.column__header}>
        <TitleEditor currentText={title} onUpdate={handleChangeTitle} />
      </div>
      <div className={styles.column__body}>
        {cards.map((card) => (
          <Card key={card.id} card={card} handleOnClick={onSelectCard} />
        ))}
      </div>
      <div className={styles.column__footer}>
        <button
          className={styles.column__footer_btn}
          onClick={() => onAddCard(id)}
        >
          + Add another card
        </button>
      </div>
    </div>
  );
};
