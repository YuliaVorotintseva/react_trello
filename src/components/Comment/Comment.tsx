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
                <>
                    <textarea
                        className={styles.comment__textarea}
                        value={currentText}
                        onChange={event => setCurrentText(event.target.value)}
                        autoFocus
                    />
                    <button
                        className={styles.comment__btn_save}
                        onClick={handleUpdateCurrentText}
                    >
                        Save changes
                    </button>
                </>
            ) : (
                <>
                    <hr />
                    <br />
                    <p>{text}</p>
                    <p>Author: {author}</p>
                    <p>Created at: {createdData.toDateString()}</p>
                    <br />
                    <div className={styles.comment__footer}>
                        <button
                            className={styles.comment__btn_edit}
                            onClick={() => setIsEditing(true)}
                        >
                            Edit
                        </button>
                        <button
                            className={styles.comment__btn_delete}
                            onClick={() => handleDelete(id)}
                        >
                            Delete
                        </button>
                    </div>
                    <br />
                    <hr />
                </>
            )}
        </div >
    )
}