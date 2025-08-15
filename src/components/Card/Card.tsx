import type { FC } from "react";

import type { CardProps } from "../../shared/api/types";

import styles from "./Card.module.css"

export type CardPropsType = {
    card: CardProps,
    handleOnClick: (card: CardProps) => void;
}

export const Card: FC<CardPropsType> = ({ card, handleOnClick }: CardPropsType) => (
    <div className={styles.card} onClick={() => handleOnClick(card)}>
        <p className={styles.card__title}>{card.title}</p>
        <br />
        <p className={styles.card__description}>{card.description}</p>
        <br />
        <div className={styles.card__comments_count}>Comments: {card.comments.length}</div>
    </div>
)