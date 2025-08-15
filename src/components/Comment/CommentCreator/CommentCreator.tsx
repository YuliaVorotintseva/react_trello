import { useState } from "react"

import "./CommentCreator.css"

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
        <div className="creator">
            <textarea
                value={newComment}
                onChange={event => setNewComment(event.target.value)}
                placeholder="Write your comment here"
            />
            <button className="creator__save_btn" onClick={handleCreateNewComment}>Save</button>
        </div>
    )
}