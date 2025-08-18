import { useState } from "react";

import type { CardProps } from "../../shared/api/types";
import { useAppSelector } from "../../app/hooks/useAppSelector";
import { SelectedCard } from "../Card/SelectedCard/SelectedCard";
import { Column } from "../Column/Column";

import styles from "./Board.module.css"

export const Board = () => {
    const board = useAppSelector(state => state.board);
    const [selectedCard, setSelectedCard] = useState<CardProps | null>(null);

    return (
        <div className={styles.board}>
            <div className={styles.board__columns}>
                {
                    board.columns.map(column => <Column
                        key={column.id}
                        id={column.id}
                        title={column.title}
                        cards={column.cards}
                    />)
                }

                {
                    selectedCard && <SelectedCard
                        card={selectedCard}
                        columnTitle={board.columns.find(column =>
                            column.id === selectedCard.columnId)?.title || ""}
                        handleClose={() => setSelectedCard(null)}
                    />
                }
            </div>
        </div>
    )
}