import { Card, type ICard } from "../Card/Card";
import { TitleEditor } from "../../utils/TitleEditor/TitleEditor";

import styles from "./Column.module.css"

export interface IColumn {
    id: string;
    title: string;
    cards: ICard[];
    handleSelectCard: (card: ICard) => void;
    handleAddCard: (columnId: string) => void;
    handleChangeColumnTitle: (columnId: string, newColumnTitle: string) => void;
}

export const Column = ({
    id, title, cards,
    handleChangeColumnTitle,
    handleAddCard,
    handleSelectCard
}: IColumn) => {
    const handleChangeTitle = (newTitle: string) => handleChangeColumnTitle(id, newTitle);

    return (
        <div className={styles.column}>
            <div className={styles.column__header}>
                <TitleEditor currentText={title} handleUpdate={handleChangeTitle} />
            </div>
            <div className={styles.column__body}>
                {
                    cards.map(card => <Card
                        key={card.id}
                        card={card}
                        handleOnClick={handleSelectCard}
                    />)
                }
            </div>
            <div className={styles.column__footer}>
                <button className={styles.column__header_btn} onClick={() => handleAddCard(id)}>
                    + Add another card
                </button>
            </div>
        </div>
    )
}