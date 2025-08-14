import type { IComment } from "../Comment/Comment";

import "./Card.css"

export interface ICard {
    id: string;
    columnId: string;
    title: string;
    description: string;
    author: string;
    comments: IComment[];
}

export type CardPropertiesType = {
    card: ICard,
    handleOnClick: (card: ICard) => void;
}

const Card = ({ card, handleOnClick }: CardPropertiesType) => (
    <div className="card" onClick={() => handleOnClick(card)}>
        <p className="card__title">{card.title}</p>
        <p className="card__description">{card.description}</p>
        <div className="card__comments_count">{card.comments.length}</div>
    </div>
)

export default Card;