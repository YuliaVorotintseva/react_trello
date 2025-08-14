import Comment from "../Comment/Comment";

import "./Card.css"

export interface ICard {
    id: string;
    columnId: string;
    title: string;
    description: string;
    author: string;
    comments: Comment[];
}

const Card = ({ id, columnId, title, description, author, comments }: ICard) => {
    return (
        <div className="card">
            <p className="card__title">{title}</p>
            <p className="card__description">{description}</p>
            <div className="card__comments_count">{comments.length}</div>
        </div>
    )
}

export default Card;