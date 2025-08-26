import type { FC } from "react";

import type { ICard } from "../../shared/api/types";

import styles from "./Card.module.css";

export type CardProps = {
  card: ICard;
  onClick: (card: ICard) => void;
};

export const Card: FC<CardProps> = ({ card, onClick }) => (
  <div className={styles.card} onClick={() => onClick(card)}>
    <p className={styles.card__title}>{card.title}</p>
    <br />
    <p className={styles.card__description}>{card.description}</p>
    <br />
    <div className={styles.card__comments_count}>
      Comments: {card.comments.length}
    </div>
  </div>
);
