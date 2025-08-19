import { useState, type FC } from "react";
import { Controller, useForm } from "react-hook-form";

import type { EditorPropsType } from "../EditorPropsType";

import styles from "./TitleEditor.module.css";

type TitleFormData = {
  newTitle: string;
};

export const TitleEditor: FC<EditorPropsType> = ({ currentText, onUpdate }) => {
  const { control, handleSubmit, reset } = useForm<TitleFormData>({
    defaultValues: { newTitle: currentText },
  });
  const [isEditing, setIsEditing] = useState(false);

  const handleOnChange = (data: TitleFormData) => {
    if (data.newTitle.trim()) {
      onUpdate(data.newTitle.trim());
      setIsEditing(false);
    }
  };

  return isEditing ? (
    <form onSubmit={handleSubmit(handleOnChange)}>
      <Controller
        name="newTitle"
        control={control}
        rules={{
          required: "Title is required",
          validate: (value) =>
            value.trim().length > 0 || "Title cannot be empty",
        }}
        render={({ field }) => (
          <input
            {...field}
            className={styles.title__editor_input}
            type="text"
            placeholder="Write new title here"
            onBlur={handleSubmit(handleOnChange)}
            onKeyDown={(event) =>
              event.key === "Enter" && handleSubmit(handleOnChange)
            }
            autoFocus
          />
        )}
      />
    </form>
  ) : (
    <h3
      className={styles.title__editor_h3}
      onClick={() => {
        setIsEditing(true);
        reset({ newTitle: currentText });
      }}
    >
      {currentText}
    </h3>
  );
};
