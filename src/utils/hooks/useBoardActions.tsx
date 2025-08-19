import type { BoardProps, CardProps, UserProps } from "../../shared/api/types";
import { saveBoard } from "../../storage";

export const useBoardActions = (
  board: BoardProps,
  user: UserProps | null,
  handleBoardChange: (updatedBoard: BoardProps) => void,
  setSelectedCard: (selectedCard: CardProps | null) => void,
) => {
  const handleSelectCard = (card: CardProps) => {
    setSelectedCard(card);
  };

  const handleAddCard = (columnId: string) => {
    const newCard: CardProps = {
      id: crypto.randomUUID(),
      columnId,
      title: "New card",
      description: "",
      author: user?.name || "",
      comments: [],
    };

    const updatedColumns = board.columns.map((column) =>
      column.id === columnId
        ? { ...column, cards: [...column.cards, newCard] }
        : column
    );

    const updatedBoard: BoardProps = {
      ...board,
      columns: updatedColumns
    };

    saveBoard(updatedBoard);
    handleBoardChange(updatedBoard);
    setSelectedCard(newCard);
  };

  const handleUpdateCard = (updatedCard: CardProps) => {
    const updatedColumns = board.columns.map((column) => ({
      ...column,
      cards: column.cards.map((card) =>
        card.id === updatedCard.id ? updatedCard : card,
      )
    }));

    const updatedBoard: BoardProps = {
      ...board,
      columns: updatedColumns
    };

    saveBoard(updatedBoard);
    handleBoardChange(updatedBoard);
  };

  const handleDeleteCard = (deletedCardId: string) => {
    const updatedColumns = board.columns.map((column) => ({
      ...column,
      cards: column.cards.filter((card) => card.id !== deletedCardId)
    }));

    const updatedBoard: BoardProps = {
      ...board,
      columns: updatedColumns
    };

    saveBoard(updatedBoard);
    handleBoardChange(updatedBoard);
    setSelectedCard(null);
  };

  const handleChangeColumnTitle = (
    columnId: string,
    newColumnTitle: string,
  ) => {
    const updatedColumns = board.columns.map((column) =>
      column.id === columnId ? { ...column, title: newColumnTitle } : column
    );

    const updatedBoard: BoardProps = {
      ...board,
      columns: updatedColumns
    };

    saveBoard(updatedBoard);
    handleBoardChange(updatedBoard);
  };

  return {
    handleAddCard,
    handleSelectCard,
    handleUpdateCard,
    handleDeleteCard,
    handleChangeColumnTitle,
  };
};
