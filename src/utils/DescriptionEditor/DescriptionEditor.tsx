import { useState, type FC } from "react";
import { Controller, useForm } from "react-hook-form";

import type { EditorType } from "../EditorType";

import styles from "./DescriptionEditor.module.css";

type DescriptionFormData = {
  newDescription: string;
};

export const DescriptionEditor: FC<EditorType> = ({
  currentText,
  onUpdate,
}) => {
  const { control, handleSubmit, reset } = useForm<DescriptionFormData>({
    defaultValues: { newDescription: currentText },
  });
  const [isEditing, setIsEditing] = useState(true);

  const handleOnChange = (data: DescriptionFormData) => {
    onUpdate(data.newDescription);
    setIsEditing(false);
  };

  return isEditing ? (
    <form onSubmit={handleSubmit(handleOnChange)}>
      <Controller
        name="newDescription"
        control={control}
        render={({ field }) => (
          <textarea
            {...field}
            className={styles.description__editor_textarea}
            placeholder="Write more details here"
          />
        )}
      />
      <button type="submit" className={styles.editor__save_btn}>
        Save changes
      </button>
    </form>
  ) : (
    <p
      className={styles.description__editor_p}
      onClick={() => {
        setIsEditing(true);
        reset({ newDescription: currentText });
      }}
    >
      {currentText || "Some details"}
    </p>
  );
};
