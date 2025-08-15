import { useState, type FC } from "react";

import type { CommentProps } from "../../shared/api/types";

import styles from "./Comment.module.css"

export const Comment: FC<CommentProps> = ({
    id, text, author, createdData,
    handleUpdate, handleDelete
}: CommentProps) => {
    const [currentText, setCurrentText] = useState(text);
    const [isEditing, setIsEditing] = useState(false);

    const handleUpdateCurrentText = () => {
        if (currentText.trim()) {
            handleUpdate(id, currentText.trim());
            setIsEditing(false);
        }
    }

    return (
        <div className={styles.comment}>
            {isEditing ? (
                <textarea
                    value={currentText}
                    onChange={event => setCurrentText(event.target.value)}
                    autoFocus
                />) : (
                <>
                    <p>{text}</p>
                    <p>{author}</p>
                    <p>{createdData.toDateString()}</p>
                    <button onClick={handleUpdateCurrentText}>Edit</button>
                    <button onClick={() => handleDelete(id)}>Delete</button>
                </>
            )}
        </div >
    )
}