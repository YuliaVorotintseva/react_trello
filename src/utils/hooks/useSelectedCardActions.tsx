import { useState } from "react";

import type { CardProps, CommentProps } from "../../shared/api/types";

export const useSelectedCardActions = (
  card: CardProps,
  handleUpdate: (updatedCard: CardProps) => void,
) => {
  const [currentCard, setCurrentCard] = useState(card);

  const handleChangeTitle = (newTitle: string) => {
    const updatedCard: CardProps = {
      ...currentCard,
      title: newTitle,
    };

    setCurrentCard(updatedCard);
    handleUpdate(updatedCard);
  };

  const handleChangeDescription = (newDescription: string) => {
    const updatedCard: CardProps = {
      ...currentCard,
      description: newDescription,
    };

    setCurrentCard(updatedCard);
    handleUpdate(updatedCard);
  };

  const handleUpdateComment = (
    updatedCommentId: string,
    updatedText: string,
  ) => {
    const updatedComments = currentCard.comments.map((comment) =>
      comment.id === updatedCommentId
        ? { ...comment, text: updatedText }
        : comment,
    );
    
    const updatedCard: CardProps = {
      ...currentCard,
      comments: updatedComments
    };

    setCurrentCard(updatedCard);
    handleUpdate(updatedCard);
  };

  const handleDeleteComment = (deletedCommentId: string) => {
    const updatedCard: CardProps = {
      ...currentCard,
      comments: currentCard.comments.filter(
        (comment) => comment.id !== deletedCommentId,
      ),
    };

    setCurrentCard(updatedCard);
    handleUpdate(updatedCard);
  };

  const handleAddComment = (text: string) => {
    const newComment: CommentProps = {
      id: crypto.randomUUID(),
      text,
      author: currentCard.author || "Any user",
      createdData: new Date(Date.now()),
      onUpdate: handleUpdateComment,
      onDelete: handleDeleteComment,
    };

    const updatedCard: CardProps = {
      ...currentCard,
      comments: [...currentCard.comments, newComment],
    };

    setCurrentCard(updatedCard);
    handleUpdate(updatedCard);
  };

  return {
    currentCard,
    handleChangeTitle,
    handleChangeDescription,
    handleAddComment,
    handleUpdateComment,
    handleDeleteComment,
  };
};
