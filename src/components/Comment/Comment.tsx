import "./Comment.css"

export interface IComment {
    id: string;
    text: string;
    author: string;
    createdData: Date;
}

const Comment = ({ id, text, author, createdData }: IComment) => {
    return (
        <div className="comment">
            <p>{text}</p>
            <p>{author}</p>
            <p>{createdData.toDateString()}</p>
        </div>
    )
}

export default Comment;