import type { ControllerRenderProps } from "react-hook-form";

import type { SelectedCardFormValues } from "../../Card/SelectedCard/SelectedCard";

import styles from "./CommentEditor.module.css";

export type CommentEditorProps = {
  id: string;
  field: ControllerRenderProps<SelectedCardFormValues>;
  onUpdate: (commentId: string, newCommentText: string) => void;
  setIsEditing: (isEditing: boolean) => void;
};

export const CommentEditor = ({
  id,
  field,
  onUpdate,
  setIsEditing,
}: CommentEditorProps) => {
  const inputField = {
    ...field,
    value: field.value as string,
  };

  return (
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
  );
};
