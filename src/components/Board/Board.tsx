import { useState, type FC } from "react";

import { Column } from "../Column/Column";
import { SelectedCard } from "../Card/SelectedCard/SelectedCard";
import { useBoardActions } from "../../utils/hooks/useBoardActions";
import type { BoardProps, CardProps, UserProps } from "../../shared/api/types";

import styles from "./Board.module.css";

export type BoardPropsType = {
  board: BoardProps;
  user: UserProps | null;
  onBoardChange: (board: BoardProps) => void;
};

export const Board: FC<BoardPropsType> = ({ board, user, onBoardChange }) => {
  const [selectedCard, setSelectedCard] = useState<CardProps | null>(null);
  const {
    handleAddCard,
    handleSelectCard,
    handleUpdateCard,
    handleDeleteCard,
    handleChangeColumnTitle,
  } = useBoardActions(board, user, onBoardChange, setSelectedCard);

  return (
    <div className={styles.board}>
      <div className={styles.board__columns}>
        {board.columns.map((column) => (
          <Column
            key={column.id}
            id={column.id}
            title={column.title}
            cards={column.cards}
            onChangeColumnTitle={handleChangeColumnTitle}
            onAddCard={handleAddCard}
            onSelectCard={handleSelectCard}
          />
        ))}

        {selectedCard && (
          <SelectedCard
            card={selectedCard}
            columnTitle={
              board.columns.find(
                (column) => column.id === selectedCard.columnId,
              )?.title || ""
            }
            onUpdate={handleUpdateCard}
            onClose={() => setSelectedCard(null)}
            onDelete={handleDeleteCard}
          />
        )}
      </div>
    </div>
  );
};
