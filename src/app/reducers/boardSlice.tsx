import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { BoardProps, CardProps, CommentProps, UserProps } from "../../shared/api/types";

const initialState: BoardProps = {
    columns: [
        { id: "0", title: "TODO", cards: [] },
        { id: "1", title: "In Progress", cards: [] },
        { id: "2", title: "Testing", cards: [] },
        { id: "3", title: "Done", cards: [] }
    ]
};

const boardSlice = createSlice({
    name: "board",
    initialState,
    reducers: {
        updateColumnTitle(state, action: PayloadAction<{ columnId: string; newTitle: string }>) {
            const { columnId, newTitle } = action.payload;
            const currentColumn = state.columns.find(column => column.id === columnId);

            if (currentColumn) {
                currentColumn.title = newTitle;
            }
        },
        addCard(state, action: PayloadAction<{ columnId: string; user: UserProps }>) {
            const { columnId, user } = action.payload;
            const currentColumn = state.columns.find(column => column.id === columnId);

            const newCard: CardProps = {
                id: Date.now().toString(),
                columnId,
                title: "New card",
                description: "",
                author: user.name,
                comments: []
            };

            currentColumn?.cards.push(newCard);
        },
        updateCard(state, action: PayloadAction<CardProps>) {
            const updatedCard = action.payload;
            const currentColumn = state.columns.find(column => column.id === updatedCard.columnId);

            if (currentColumn) {
                const index = currentColumn.cards.findIndex(card => card.id === updatedCard.id);
                currentColumn.cards[index] = updatedCard;
            }
        },
        deleteCard(state, action: PayloadAction<{ columnId: string; deletedCardId: string }>) {
            const { columnId, deletedCardId } = action.payload;
            const currentColumn = state.columns.find(column => column.id === columnId);

            if (currentColumn) {
                currentColumn.cards = currentColumn.cards.filter(card => card.id !== deletedCardId);
            }
        },
        addComment(state, action: PayloadAction<{
            columnId: string; cardId: string; commentText: string
        }>) {
            const { columnId, cardId, commentText } = action.payload;
            const currentColumn = state.columns.find(column => column.id === columnId);

            if (currentColumn) {
                const currentCard = currentColumn.cards.find(card => card.id === cardId);

                const newComment: CommentProps = {
                    id: Date.now().toString(),
                    text: commentText,
                    author: currentCard?.author || "Any user",
                    createdData: new Date(Date.now())
                };

                currentCard?.comments.push(newComment);
            }
        },
        updateComment(state, action: PayloadAction<{
            columnId: string; cardId: string; commentId: string; newCommentText: string
        }>) {
            const { columnId, cardId, commentId, newCommentText } = action.payload;
            const currentColumn = state.columns.find(column => column.id === columnId);

            if (currentColumn) {
                const currentCard = currentColumn.cards.find(card => card.id === cardId);
                const currentComment = currentCard?.comments.find(comment => comment.id === commentId);
                if (currentComment) {
                    currentComment.text = newCommentText;
                }
            }
        },
        deleteComment(state, action: PayloadAction<{ columnId: string; cardId: string; commentId: string }>) {
            const { columnId, cardId, commentId } = action.payload;
            const currentColumn = state.columns.find(column => column.id === columnId);

            if (currentColumn) {
                const currentCard = currentColumn.cards.find(card => card.id === cardId);
                if (currentCard) {
                    currentCard.comments = currentCard.comments.filter(comment => comment.id !== commentId);
                }
            }
        }
    }
})

export const {
    updateColumnTitle,
    addCard,
    updateCard,
    deleteCard,
    addComment,
    updateComment,
    deleteComment
} = boardSlice.actions;

export default boardSlice.reducer;