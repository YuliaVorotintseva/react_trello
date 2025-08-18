import { useState, type FC } from "react";

import type { EditorPropsType } from "../EditorPropertiesType";

import styles from "./DescriptionEditor.module.css"

export const DescriptionEditor: FC<EditorPropsType> = (
    { currentText, handleUpdate }: EditorPropsType
) => {
    const [newDescription, setNewDescription] = useState(currentText);
    const [isEditing, setIsEditing] = useState(true);

    const handleOnChange = () => {
        handleUpdate(newDescription);
        setIsEditing(false);
    }

    return isEditing ?
        <textarea
            className={styles.description__editor_textarea}
            value={newDescription}
            onChange={event => setNewDescription(event.target.value)}
            onBlur={handleOnChange}
            onKeyDown={event => event.key === "Enter" && handleOnChange()}
            placeholder="Write more details here"
        /> : <p
            className={styles.description__editor_p}
            onClick={() => setIsEditing(true)}
        >
            {newDescription || "Some details"}
        </p>
}