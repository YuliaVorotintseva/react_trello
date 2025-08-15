import { useState, type FC } from "react"

import styles from "./CommentCreator.module.css"

export type CommentCreatorPropsType = {
    handleAddComment: (text: string) => void;
}

export const CommentCreator: FC<CommentCreatorPropsType> = (
    { handleAddComment }: CommentCreatorPropsType
) => {
    const [newComment, setNewComment] = useState("");

    const handleCreateNewComment = () => {
        if (newComment.trim()) {
            handleAddComment(newComment.trim());
            setNewComment("");
        }
    }

    return (
        <div className={styles.creator}>
            <textarea
                className={styles.comment__creator_textarea}
                value={newComment}
                onChange={event => setNewComment(event.target.value)}
                placeholder="Write your comment here"
            />
            <button
                className={styles.creator__save_btn}
                onClick={handleCreateNewComment}
            >
                Save comment
            </button>
        </div>
    )
}