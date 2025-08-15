import type { FC } from "react";

import { Card } from "../Card/Card";
import { TitleEditor } from "../../utils/TitleEditor/TitleEditor";
import type { ColumnProps } from "../../shared/api/types";

import styles from "./Column.module.css"

export const Column: FC<ColumnProps> = ({
    id, title, cards,
    handleChangeColumnTitle,
    handleAddCard,
    handleSelectCard
}: ColumnProps) => {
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