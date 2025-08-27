import { useState } from "react";
import { createPortal } from "react-dom";

import { useAppSelector } from "../../store/store";
import { SelectedCard } from "../Card/SelectedCard/SelectedCard";
import { Column, type ColumnProps } from "../Column/Column";
import type { ICard } from "../../shared/api/types";

import styles from "./Board.module.css";

export const Board = () => {
  const board = useAppSelector((state) => state.board);
  const [selectedCard, setSelectedCard] = useState<ICard | null>(null);

  return (
    <div className={styles.board}>
      <div className={styles.board__columns}>
        {board.columns.map((column: ColumnProps) => (
          <Column
            key={column.id}
            id={column.id}
            title={column.title}
            cards={column.cards}
            onSelectCard={setSelectedCard}
          />
        ))}

        {selectedCard &&
          createPortal(
            <SelectedCard
              card={selectedCard}
              columnTitle={
                board.columns.find(
                  (column: ColumnProps) => column.id === selectedCard.columnId,
                )?.title || ""
              }
              onClose={() => setSelectedCard(null)}
            />,
            document.body,
          )}
      </div>
    </div>
  );
};
