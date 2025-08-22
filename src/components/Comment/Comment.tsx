import { useState, type FC } from "react";
import type { ControllerRenderProps } from "react-hook-form";

import type { SelectedCardFormValues } from "../Card/SelectedCard/SelectedCard";

import styles from "./Comment.module.css";

export interface CommentProps {
  id: string;
  text: string;
  author: string;
  createdAt: string;
  field: ControllerRenderProps<SelectedCardFormValues>;
  onUpdate: (commentId: string, newCommentText: string) => void;
  onDelete: (commentId: string) => void;
}

export const Comment: FC<CommentProps> = ({
  id,
  text,
  author,
  createdAt,
  field,
  onUpdate,
  onDelete,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const inputField = {
    ...field,
    value: field.value as string,
  };

  return (
    <div className={styles.comment}>
      {isEditing ? (
        <>
          <textarea
            {...inputField}
            className={styles.comment__textarea}
            onKeyDown={(event) => {
              if (event.key === "Enter" && event.ctrlKey) {
                event.preventDefault();
                onUpdate(id, field.value.toString());
                setIsEditing(false);
              } else if (event.key === "Escape") {
                setIsEditing(false);
              }
            }}
            autoFocus
          />
          <button
            type="button"
            className={styles.comment__btn_save}
            onClick={() => {
              onUpdate(id, field.value.toString());
              setIsEditing(false);
            }}
          >
            Save
          </button>
        </>
      ) : (
        <>
          <hr />
          <br />
          <p>{text}</p>
          <p>Author: {author}</p>
          <p>Created at: {new Date(parseInt(createdAt)).toLocaleString()}</p>
          <br />
          <div className={styles.comment__footer}>
            <button
              type="button"
              className={styles.comment__btn_edit}
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button
              type="button"
              className={styles.comment__btn_delete}
              onClick={() => onDelete(id)}
            >
              Delete
            </button>
          </div>
          <br />
          <hr />
        </>
      )}
    </div>
  );
};
