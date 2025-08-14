import Comment from "../Comment/Comment";

import "./Card.css"

export type CardPropertiesType = {
    id: string;
    columnId: string;
    title: string;
    description: string;
    author: string;
    comments: Comment[];
}

const Card = ({ id, columnId, title, description, author, comments }: CardPropertiesType) => {
    return (
        <div className="card">
            <p>{title}</p>
            <p>{description}</p>
        </div>
    )
}

export default Card;