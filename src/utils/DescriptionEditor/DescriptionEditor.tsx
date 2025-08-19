import { useState, type FC } from "react";
import { Controller, useForm } from "react-hook-form";

import type { EditorPropsType } from "../EditorPropsType";

import styles from "./DescriptionEditor.module.css";

type DescriptionFormData = {
  newDescription: string;
};

export const DescriptionEditor: FC<EditorPropsType> = ({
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
            onBlur={handleSubmit(handleOnChange)}
            onKeyDown={(event) =>
              event.key === "Enter" && handleSubmit(handleOnChange)()
            }
          />
        )}
      />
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
