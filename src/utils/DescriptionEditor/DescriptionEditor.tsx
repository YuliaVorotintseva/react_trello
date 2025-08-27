import { useState, type FC } from "react";

import type { EditorType } from "../EditorType";

import styles from "./DescriptionEditor.module.css";

export type DescriptionEditorProps = EditorType;

export const DescriptionEditor: FC<DescriptionEditorProps> = ({ field }) => {
  const [isEditing, setIsEditing] = useState(false);

  return isEditing ? (
    <>
      <textarea
        {...field}
        className={styles.description__editor_textarea}
        placeholder="Write more details here"
        onKeyDown={(event) => {
          if (
            (event.key === "Enter" && event.ctrlKey) ||
            event.key === "Escape"
          ) {
            setIsEditing(false);
          }
        }}
        onBlur={() => setIsEditing(false)}
        autoFocus
      />
      <button
        type="button"
        className={styles.editor__save_btn}
        onClick={() => setIsEditing(false)}
      >
        Save
      </button>
    </>
  ) : (
    <p
      className={styles.description__editor_p}
      onClick={() => setIsEditing(true)}
    >
      {field.value || "Some details"}
    </p>
  );
};
