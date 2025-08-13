import "./Comment.css"

export type CommentPropertiesType = {
    text: string;
    author: string;
}

const Comment = ({text, author}: CommentPropertiesType) => {
    return (
        <div className="comment">
            <p>{text}</p>
            <p>{author}</p>
        </div>
    )
}

export default Comment;