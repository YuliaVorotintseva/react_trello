import { useState } from "react";

import { saveBoard, type IBoard, type IUser } from "../../storage";
import type { ICard } from "../Card/Card";
import { Column } from "../Column/Column";
import { SelectedCard } from "../Card/SelectedCard/SelectedCard";

import styles from "./Board.module.css"

export type BoardPropertiesType = {
    board: IBoard;
    user: IUser | null;
    handleBoardChange: (board: IBoard) => void;
}

export const Board = ({ board, user, handleBoardChange }: BoardPropertiesType) => {
    const [selectedCard, setSelectedCard] = useState<ICard | null>(null);

    const handleSelectCard = (card: ICard) => {
        setSelectedCard(card);
    }

    const handleAddCard = (columnId: string) => {
        const newCard: ICard = {
            id: Date.now().toString(),
            columnId,
            title: "New card",
            description: "",
            author: user?.name || "",
            comments: []
        };

        const updatedBoard: IBoard = {
            ...board,
            columns: board.columns.map(
                column => column.id === columnId ?
                    { ...column, cards: [...column.cards, newCard] } : column
            )
        };

        saveBoard(updatedBoard);
        handleBoardChange(updatedBoard);
        setSelectedCard(newCard);
    }

    const handleUpdateCard = (updatedCard: ICard) => {
        const updatedBoard: IBoard = {
            ...board,
            columns: board.columns.map(column => ({
                ...column,
                cards: column.cards.map(card => card.id === updatedCard.id ? updatedCard : card)
            }))
        }

        saveBoard(updatedBoard);
        handleBoardChange(updatedBoard);
    }

    const handleDeleteCard = (deletedCardId: string) => {
        const updatedBoard: IBoard = {
            ...board,
            columns: board.columns.map(column => ({
                ...column,
                cards: column.cards.filter(card => card.id !== deletedCardId)
            }))
        }

        saveBoard(updatedBoard);
        handleBoardChange(updatedBoard);
        setSelectedCard(null);
    }

    const handleChangeColumnTitle = (columnId: string, newColumnTitle: string) => {
        const updatedBoard: IBoard = {
            ...board,
            columns: board.columns.map(column => column.id === columnId ?
                { ...column, title: newColumnTitle } : column)
        }

        saveBoard(updatedBoard);
        handleBoardChange(updatedBoard);
    }

    return (
        <div className={styles.board}>
            <div className={styles.board__columns}>
                {
                    board.columns.map(column => <Column
                        key={column.id}
                        id={column.id}
                        title={column.title}
                        cards={column.cards}
                        handleChangeColumnTitle={handleChangeColumnTitle}
                        handleAddCard={handleAddCard}
                        handleSelectCard={handleSelectCard}
                    />)
                }

                {
                    selectedCard && <SelectedCard
                        card={selectedCard}
                        columnTitle={board.columns.find(column =>
                            column.id === selectedCard.columnId)?.title || ""}
                        handleUpdate={handleUpdateCard}
                        handleClose={() => setSelectedCard(null)}
                        handleDelete={handleDeleteCard}
                    />
                }
            </div>
        </div>
    )
}