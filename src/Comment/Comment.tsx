import "./Comment.css"

export type CommentPropertiesType = {
    id: string;
    text: string;
    author: string;
    createdData: Date;
}

const Comment = ({ id, text, author, createdData }: CommentPropertiesType) => {
    return (
        <div className="comment">
            <p>{text}</p>
            <p>{author}</p>
        </div>
    )
}

export default Comment;