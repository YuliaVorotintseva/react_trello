import { useState } from "react";

import type { EditorPropertiesType } from "../EditorPropertiesType";

import styles from "./TitleEditor.module.css"

export const TitleEditor = ({ currentText, handleUpdate }: EditorPropertiesType) => {
    const [newTitle, setNewTitle] = useState(currentText);
    const [isEditing, setIsEditing] = useState(false);

    const handleOnChange = () => {
        if (newTitle.trim()) {
            handleUpdate(newTitle.trim());
            setIsEditing(false);
        }
    }

    return isEditing ?
        <input
            className={styles.title__editor_input}
            type="text"
            value={newTitle}
            onChange={event => setNewTitle(event.target.value)}
            onBlur={handleOnChange}
            onKeyDown={event => event.key === "Enter" && handleOnChange()}
            placeholder="Write new title here"
            autoFocus
        /> : <h3 onClick={() => setIsEditing(true)}>{newTitle}</h3>
}