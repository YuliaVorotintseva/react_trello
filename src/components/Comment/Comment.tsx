import { useState } from "react";

import styles from "./Comment.module.css"

export interface IComment {
    id: string;
    text: string;
    author: string;
    createdData: Date;
    handleUpdate: (updatedCommentId: string, updatedText: string) => void;
    handleDelete: (commentId: string) => void;
}

export const Comment = ({
    id, text, author, createdData,
    handleUpdate, handleDelete
}: IComment) => {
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