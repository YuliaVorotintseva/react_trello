import type { IComment } from "../Comment/Comment";

import styles from "./Card.module.css"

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

export const Card = ({ card, handleOnClick }: CardPropertiesType) => (
    <div className={styles.card} onClick={() => handleOnClick(card)}>
        <p className={styles.card__title}>{card.title}</p>
        <p className={styles.card__description}>{card.description}</p>
        <div className={styles.card__comments_count}>{card.comments.length}</div>
    </div>
)