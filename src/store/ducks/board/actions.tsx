import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type {
  BoardProps,
  CardProps,
  SerializableComment,
  UserProps,
} from "../../../shared/api/types";

const initialState: BoardProps = {
  columns: [
    { id: crypto.randomUUID(), title: "TODO", cards: [] },
    { id: crypto.randomUUID(), title: "In Progress", cards: [] },
    { id: crypto.randomUUID(), title: "Testing", cards: [] },
    { id: crypto.randomUUID(), title: "Done", cards: [] },
  ],
};

const boardSlice = createSlice({
  name: "board",
  initialState,
  reducers: {
    updateColumnTitle(
      state,
      action: PayloadAction<{ columnId: string; newTitle: string }>,
    ) {
      const { columnId, newTitle } = action.payload;
      const currentColumn = state.columns.find(
        (column) => column.id === columnId,
      );

      if (currentColumn) {
        currentColumn.title = newTitle;
      }
    },
    addCard(
      state,
      action: PayloadAction<{ columnId: string; user: UserProps | null }>,
    ) {
      const { columnId, user } = action.payload;
      const currentColumn = state.columns.find(
        (column) => column.id === columnId,
      );

      const newCard: CardProps = {
        id: crypto.randomUUID(),
        columnId,
        title: "New card",
        description: "",
        author: user?.name,
        comments: [],
      };

      if (currentColumn) {
        currentColumn.cards.push(newCard);
      }
    },
    updateCard(state, action: PayloadAction<CardProps>) {
      const updatedCard = action.payload;
      const currentColumn = state.columns.find(
        (column) => column.id === updatedCard.columnId,
      );

      if (currentColumn) {
        const index = currentColumn.cards.findIndex(
          (card) => card.id === updatedCard.id,
        );
        currentColumn.cards[index] = updatedCard;
      }
    },
    deleteCard(
      state,
      action: PayloadAction<{ columnId: string; deletedCardId: string }>,
    ) {
      const { columnId, deletedCardId } = action.payload;
      const currentColumn = state.columns.find(
        (column) => column.id === columnId,
      );

      if (currentColumn) {
        currentColumn.cards = currentColumn.cards.filter(
          (card) => card.id !== deletedCardId,
        );
      }
    },
    addComment(
      state,
      action: PayloadAction<{
        columnId: string;
        cardId: string;
        commentText: string;
      }>,
    ) {
      const { columnId, cardId, commentText } = action.payload;
      const currentColumn = state.columns.find(
        (column) => column.id === columnId,
      );

      if (currentColumn) {
        const currentCard = currentColumn.cards.find(
          (card) => card.id === cardId,
        );

        const newComment: SerializableComment = {
          id: crypto.randomUUID(),
          text: commentText,
          author: currentCard?.author || "Any user",
          createdData: new Date(Date.now()).toString(),
        };

        if (currentCard) {
          currentCard.comments.push(newComment);
        }
      }
    },
    updateComment(
      state,
      action: PayloadAction<{
        columnId: string;
        cardId: string;
        commentId: string;
        newCommentText: string;
      }>,
    ) {
      const { columnId, cardId, commentId, newCommentText } = action.payload;
      const currentColumn = state.columns.find(
        (column) => column.id === columnId,
      );

      if (currentColumn) {
        const currentCard = currentColumn.cards.find(
          (card) => card.id === cardId,
        );

        const currentComment = currentCard?.comments.find(
          (comment) => comment.id === commentId,
        );

        if (currentComment) {
          currentComment.text = newCommentText;
        }
      }
    },
    deleteComment(
      state,
      action: PayloadAction<{
        columnId: string;
        cardId: string;
        commentId: string;
      }>,
    ) {
      const { columnId, cardId, commentId } = action.payload;
      const currentColumn = state.columns.find(
        (column) => column.id === columnId,
      );

      if (currentColumn) {
        const currentCard = currentColumn.cards.find(
          (card) => card.id === cardId,
        );

        if (currentCard) {
          currentCard.comments = currentCard.comments.filter(
            (comment) => comment.id !== commentId,
          );
        }
      }
    },
  },
});

export const {
  updateColumnTitle,
  addCard,
  updateCard,
  deleteCard,
  addComment,
  updateComment,
  deleteComment,
} = boardSlice.actions;

export default boardSlice.reducer;
