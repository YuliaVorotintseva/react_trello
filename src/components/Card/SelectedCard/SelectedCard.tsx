import { useEffect, type FC } from "react";

import { Comment } from "../../Comment/Comment";
import { CommentCreator } from "../../Comment/CommentCreator/CommentCreator";
import { TitleEditor } from "../../../utils/TitleEditor/TitleEditor";
import { DescriptionEditor } from "../../../utils/DescriptionEditor/DescriptionEditor";
import { useAppDispatch } from "../../../app/hooks/useAppDispatch";
import {
  addComment,
  deleteCard,
  deleteComment,
  updateCard,
  updateComment,
} from "../../../app/reducers/boardSlice";
import type { CardProps } from "../../../shared/api/types";

import styles from "./SelectedCard.module.css";

export type SelectedCardPropsType = {
  card: CardProps;
  columnTitle: string;
  onClose: () => void;
};

export const SelectedCard: FC<SelectedCardPropsType> = ({
  card,
  columnTitle,
  onClose,
}) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  }, [onClose]);

  const handleAddComment = (commentText: string) =>
    dispatch(
      addComment({ columnId: card.columnId, cardId: card.id, commentText }),
    );

  const handleUpdateComment = (commentId: string, newCommentText: string) =>
    dispatch(
      updateComment({
        columnId: card.columnId,
        cardId: card.id,
        commentId,
        newCommentText,
      }),
    );

  const handleDeleteComment = (commentId: string) =>
    dispatch(
      deleteComment({ columnId: card.columnId, cardId: card.id, commentId }),
    );

  return (
    <div className={styles.overlay}>
      <div className={styles.modal__selected_card}>
        <button className={styles.modal__close_btn} onClick={onClose}>
          x
        </button>
        <div className={styles.modal__header}>
          <TitleEditor
            currentText={card.title}
            onUpdate={(newTitle: string) =>
              dispatch(updateCard({ ...card, title: newTitle }))
            }
          />
          <br />
          <p>Column: {columnTitle}</p>
        </div>
        <div className={styles.modal__body}>
          <p>Author: {card.author}</p>
          <br />
          <p>Description:</p>
          <DescriptionEditor
            currentText={card.description}
            onUpdate={(newDescription: string) =>
              dispatch(updateCard({ ...card, description: newDescription }))
            }
          />
          <br />
          <h3>Comments: {card.comments.length}</h3>
          <br />
          <div className={styles.modal__body_comments}>
            {card.comments.map((comment) => (
              <Comment
                key={comment.id}
                id={comment.id}
                text={comment.text}
                author={comment.author}
                createdData={comment.createdData}
                onUpdate={handleUpdateComment}
                onDelete={handleDeleteComment}
              />
            ))}
          </div>
          <br />
          <CommentCreator handleAddComment={handleAddComment} />
        </div>
        <br />
        <div className={styles.modal__footer}>
          <button className={styles.modal__save_btn} onClick={onClose}>
            Save
          </button>
          <button
            className={styles.modal__delete_btn}
            onClick={() => {
              dispatch(
                deleteCard({ columnId: card.columnId, deletedCardId: card.id }),
              );
              onClose();
            }}
          >
            Delete card
          </button>
        </div>
      </div>
    </div>
  );
};
