import { useState, type FC } from "react";

import type { EditorType } from "../EditorType";

import styles from "./TitleEditor.module.css";

export type TitleEditorProps = EditorType;

export const TitleEditor: FC<TitleEditorProps> = ({ field }) => {
  const [isEditing, setIsEditing] = useState(false);

  return isEditing ? (
    <input
      {...field}
      className={styles.title__editor_input}
      type="text"
      placeholder="Write new title here"
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === "Escape") {
          setIsEditing(false);
        }
      }}
      onBlur={() => setIsEditing(false)}
      autoFocus
    />
  ) : (
    <h3 className={styles.title__editor_h3} onClick={() => setIsEditing(true)}>
      {field.value}
    </h3>
  );
};
