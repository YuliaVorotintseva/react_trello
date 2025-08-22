import { useState, type FC } from "react";
import { Controller, useForm } from "react-hook-form";

import styles from "./Comment.module.css";

type EditCommentFormData = {
  newCommentText: string;
};

export interface CommentProps {
  id: string;
  text: string;
  author: string;
  createdData: string;
  onUpdate: (commentId: string, newCommentText: string) => void;
  onDelete: (commentId: string) => void;
}

export const Comment: FC<CommentProps> = ({
  id,
  text,
  author,
  createdData,
  onUpdate,
  onDelete,
}) => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<EditCommentFormData>({ defaultValues: { newCommentText: text } });
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdateCurrentText = (data: EditCommentFormData) => {
    if (data.newCommentText.trim()) {
      onUpdate(id, data.newCommentText.trim());
      setIsEditing(false);
    }
  };

  return (
    <div className={styles.comment}>
      {isEditing ? (
        <form onSubmit={handleSubmit(handleUpdateCurrentText)}>
          <Controller
            name="newCommentText"
            control={control}
            rules={{
              required: "Comment text is required",
              validate: (value) =>
                value.trim().length > 0 || "Comment cannot be empty",
            }}
            render={({ field }) => (
              <textarea
                {...field}
                className={styles.comment__textarea}
                autoFocus
              />
            )}
          />
          <button
            className={styles.comment__btn_save}
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Saving..." : "Save changes"}
          </button>
        </form>
      ) : (
        <>
          <hr />
          <br />
          <p>{text}</p>
          <p>Author: {author}</p>
          <p>Created at: {createdData}</p>
          <br />
          <div className={styles.comment__footer}>
            <button
              className={styles.comment__btn_edit}
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button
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
