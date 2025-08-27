import { useState, type FC } from "react";
import { Controller, useForm } from "react-hook-form";

import { Card } from "../Card/Card";
import { addCard, updateColumnTitle } from "../../store/ducks/board/actions";
import { useAppSelector } from "../../store/store";
import { useAppDispatch } from "../../store/store";
import type { ICard } from "../../shared/api/types";

import styles from "./Column.module.css";

export type ColumnFormData = {
  column: string;
};

export interface ColumnProps {
  id: string;
  title: string;
  cards: ICard[];
  onSelectCard: (card: ICard) => void;
}

export const Column: FC<ColumnProps> = ({ id, title, cards, onSelectCard }) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.currentUser);
  const [isEditing, setIsEditing] = useState(false);
  const { control } = useForm<ColumnFormData>();

  const handleChangeTitle = (newTitle: string) =>
    dispatch(updateColumnTitle({ columnId: id, newTitle }));

  return (
    <div className={styles.column}>
      <div className={styles.column__header}>
        <Controller
          name="column"
          control={control}
          rules={{
            required: "Name is required",
            validate: (value) =>
              value.trim().length > 0 || "Name cannot be empty or just spaces",
          }}
          render={({ field }) => (
            <>
              {isEditing ? (
                <input
                  {...field}
                  className={styles.column__editor_input}
                  type="text"
                  placeholder="Write new title here"
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === "Escape") {
                      handleChangeTitle(field.value);
                      setIsEditing(false);
                    }
                  }}
                  onBlur={() => setIsEditing(false)}
                  autoFocus
                />
              ) : (
                <h3
                  className={styles.title__editor_h3}
                  onClick={() => setIsEditing(true)}
                >
                  {field.value || title}
                </h3>
              )}
            </>
          )}
        />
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
