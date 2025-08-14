import { useState } from "react";

import "./ColumnEditor.css"

export type ColumnEditorPropertiesType = {
    title: string;
    handleChangeTitle: (title: string) => void;
}

const ColumnEditor = ({ title, handleChangeTitle }: ColumnEditorPropertiesType) => {
    const [newTitle, setNewTitle] = useState(title);
    const [isEditing, setIsEditing] = useState(false);

    const handleOnChange = () => {
        if (newTitle.trim()) {
            handleChangeTitle(newTitle.trim());
            setIsEditing(false);
        }
    }

    return isEditing ?
        <input
            className="column__editor_input"
            type="text"
            value={newTitle}
            onChange={event => setNewTitle(event.target.value)}
            onBlur={handleOnChange}
            onKeyDown={event => event.key === "Enter" && handleOnChange()}
            placeholder="Write new name of the column"
            autoFocus
        /> : <h3 onClick={() => setIsEditing(true)}>{title}</h3>
}

export default ColumnEditor;