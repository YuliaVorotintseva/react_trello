import { useEffect, type FC } from "react";
import {
  Controller,
  FormProvider,
  useFieldArray,
  useForm,
} from "react-hook-form";

import { Comment } from "../../Comment/Comment";
import { CommentCreator } from "../../Comment/CommentCreator/CommentCreator";
import { TitleEditor } from "../../../utils/TitleEditor/TitleEditor";
import { DescriptionEditor } from "../../../utils/DescriptionEditor/DescriptionEditor";
import { useAppDispatch } from "../../../store/store";
import {
  addComment,
  deleteCard,
  deleteComment,
  updateCard,
  updateComment,
} from "../../../store/ducks/board/actions";
import type { ICard, IComment } from "../../../shared/api/types";

import styles from "./SelectedCard.module.css";

export interface SelectedCardFormValues {
  title: string;
  description: string;
  comments: IComment[];
}

export type SelectedCardProps = {
  card: ICard;
  columnTitle: string;
  onClose: () => void;
};

export const SelectedCard: FC<SelectedCardProps> = ({
  card,
  columnTitle,
  onClose,
}) => {
  const dispatch = useAppDispatch();

  const methods = useForm<SelectedCardFormValues>({
    defaultValues: {
      title: card.title,
      description: card.description,
      comments: card.comments.map((comment) => ({ ...comment })),
    }
  });

  const { control, handleSubmit, reset, setValue, getValues } = methods;

  const { fields, remove } = useFieldArray({
    control,
    name: "comments",
  });

  useEffect(() => {
    const values = getValues();
    if (
      values.title !== card.title ||
      values.description !== card.description ||
      values.comments.length !== card.comments.length
    ) {
      reset({
        title: card.title,
        description: card.description,
        comments: card.comments.map((comment) => ({ ...comment })),
      });
    }
  }, [card, reset, getValues]);

  const onSubmit = (data: SelectedCardFormValues) => {
    dispatch(
      updateCard({
        ...card,
        title: data.title.trim(),
        description: data.description.trim(),
      }),
    );

    data.comments.forEach((updatedComment) => {
      const oldComment = card.comments.find(
        (comment) => comment.id === updatedComment.id,
      );
      if (oldComment && oldComment.text !== updatedComment.text) {
        dispatch(
          updateComment({
            columnId: card.columnId,
            cardId: card.id,
            commentId: updatedComment.id,
            newCommentText: updatedComment.text.trim(),
          }),
        );
      }
    });

    onClose();
  };

  const handleAddComment = (commentText: string) => {
    if (!commentText.trim()) {
      return;
    }

    const newComment = {
      id: crypto.randomUUID(),
      text: commentText.trim(),
      author: card.author || "Anonymous",
      createdAt: Date.now().toString(),
    };

    setValue("comments", [...getValues("comments"), newComment]);

    dispatch(
      addComment({
        columnId: card.columnId,
        cardId: card.id,
        newComment,
      }),
    );
  };

  const handleUpdateComment = (commentId: string, newCommentText: string) => {
    const index = getValues("comments").findIndex(
      (comment) => comment.id === commentId,
    );
    if (index === -1) {
      return;
    }

    setValue(`comments.${index}.text`, newCommentText);

    dispatch(
      updateComment({
        columnId: card.columnId,
        cardId: card.id,
        commentId,
        newCommentText: newCommentText.trim(),
      }),
    );
  };

  const handleDeleteComment = (commentId: string) => {
    const index = fields.findIndex((comment) => comment.id === commentId);

    if (index === -1) {
      console.log("Comment not found");
      return;
    }

    remove(index);

    dispatch(
      deleteComment({
        columnId: card.columnId,
        cardId: card.id,
        commentId,
      }),
    );
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className={styles.overlay}>
      <div className={styles.modal__selected_card}>
        <button className={styles.modal__close_btn} onClick={onClose}>
          ×
        </button>

        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className={styles.modal__header}>
              <Controller
                name="title"
                control={control}
                rules={{
                  required: "Title is required",
                  validate: (value) =>
                    value.trim().length > 0 || "Title cannot be empty",
                }}
                render={({ field }) => <TitleEditor field={field} />}
              />
              <br />
              <p>Column: {columnTitle}</p>
            </div>

            <div className={styles.modal__body}>
              <p>Author: {card.author || "Unknown author"}</p>
              <br />
              <p>Description:</p>
              <Controller
                name="description"
                control={control}
                render={({ field }) => <DescriptionEditor field={field} />}
              />
              <br />
              <h3>Comments: {fields.length}</h3>
              <br />
              <div className={styles.modal__body_comments}>
                {fields.map((comment, index) => (
                  <Controller
                    key={comment.id}
                    name={`comments.${index}.text`}
                    control={control}
                    rules={{
                      validate: (value) =>
                        value.trim().length > 0 || "Comment cannot be empty",
                    }}
                    render={({ field }) => (
                      <Comment
                        id={comment.id}
                        text={field.value}
                        author={comment.author}
                        createdAt={comment.createdAt}
                        field={field}
                        onUpdate={handleUpdateComment}
                        onDelete={handleDeleteComment}
                      />
                    )}
                  />
                ))}
              </div>
              <br />
              <CommentCreator handleAddComment={handleAddComment} />
            </div>

            <br />
            <div className={styles.modal__footer}>
              <button type="submit" className={styles.modal__save_btn}>
                Save
              </button>
              <button
                type="button"
                className={styles.modal__delete_btn}
                onClick={() => {
                  dispatch(
                    deleteCard({
                      columnId: card.columnId,
                      deletedCardId: card.id,
                    }),
                  );
                  onClose();
                }}
              >
                Delete card
              </button>
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
};
