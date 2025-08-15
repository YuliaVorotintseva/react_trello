import { useState } from "react"

import styles from "./CommentCreator.module.css"

export type CommentCreatorPropertiesType = {
    handleAddComment: (text: string) => void;
}

export const CommentCreator = ({ handleAddComment }: CommentCreatorPropertiesType) => {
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
                value={newComment}
                onChange={event => setNewComment(event.target.value)}
                placeholder="Write your comment here"
            />
            <button className={styles.creator__save_btn} onClick={handleCreateNewComment}>Save</button>
        </div>
    )
}