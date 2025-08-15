import type { BoardProps, CardProps, UserProps } from "../../shared/api/types";
import { saveBoard } from "../../storage";

export const useBoardActions = (
    board: BoardProps,
    user: UserProps | null,
    handleBoardChange: (updatedBoard: BoardProps) => void,
    setSelectedCard: (selectedCard: CardProps | null) => void
) => {
    const handleSelectCard = (card: CardProps) => {
        setSelectedCard(card);
    }

    const handleAddCard = (columnId: string) => {
        const newCard: CardProps = {
            id: Date.now().toString(),
            columnId,
            title: "New card",
            description: "",
            author: user?.name || "",
            comments: []
        };

        const updatedBoard: BoardProps = {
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

    const handleUpdateCard = (updatedCard: CardProps) => {
        const updatedBoard: BoardProps = {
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
        const updatedBoard: BoardProps = {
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
        const updatedBoard: BoardProps = {
            ...board,
            columns: board.columns.map(column => column.id === columnId ?
                { ...column, title: newColumnTitle } : column)
        }

        saveBoard(updatedBoard);
        handleBoardChange(updatedBoard);
    }

    return {
        handleAddCard,
        handleSelectCard,
        handleUpdateCard,
        handleDeleteCard,
        handleChangeColumnTitle
    };
}