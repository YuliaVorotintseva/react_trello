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
    },
    mode: "onBlur",
  });

  const { control, handleSubmit, reset, setValue, getValues } = methods;

  const { fields, remove, update } = useFieldArray({
    control,
    name: "comments",
  });

  useEffect(() => {
    const values = getValues();
    const commentsEqual =
      values.comments.length === card.comments.length &&
      values.comments.every((currentComment) => {
        const oldComment = card.comments.find(
          (comment) => comment.id === currentComment.id,
        );
        return oldComment && oldComment.text === currentComment.text;
      });

    if (
      values.title !== card.title ||
      values.description !== card.description ||
      !commentsEqual
    ) {
      reset({
        title: card.title,
        description: card.description,
        comments: card.comments.map((comment) => ({ ...comment })),
      });
    }
  }, [card, reset, getValues]);

  const onSubmit = (data: SelectedCardFormValues) => {
    const oldComments = card.comments;
    const newComments = data.comments;

    if (
      data.title.trim() !== card.title ||
      data.description.trim() !== card.description
    ) {
      dispatch(
        updateCard({
          ...card,
          title: data.title.trim(),
          description: data.description.trim(),
        }),
      );
    }

    const deletedComments = oldComments.filter(
      (oldComment) =>
        !newComments.find((comment) => comment.id === oldComment.id),
    );
    deletedComments.forEach((comment) => {
      dispatch(
        deleteComment({
          columnId: card.columnId,
          cardId: card.id,
          commentId: comment.id,
        }),
      );
    });

    const addedComments = newComments.filter(
      (comment) =>
        !oldComments.find((oldComment) => oldComment.id === comment.id),
    );
    addedComments.forEach((comment) => {
      dispatch(
        addComment({
          columnId: card.columnId,
          cardId: card.id,
          newComment: comment,
        }),
      );
    });

    newComments.forEach((currentComment) => {
      const oldComment = oldComments.find(
        (comment) => comment.id === currentComment.id,
      );
      if (oldComment && oldComment.text !== currentComment.text) {
        dispatch(
          updateComment({
            columnId: card.columnId,
            cardId: card.id,
            commentId: currentComment.id,
            newCommentText: currentComment.text.trim(),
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
      author: card.author || "Unknown author",
      createdAt: Date.now().toString(),
    };

    setValue("comments", [...getValues("comments"), newComment]);
  };

  const handleUpdateComment = (commentId: string, newCommentText: string) => {
    const index = getValues("comments").findIndex(
      (comment) => comment.id === commentId,
    );
    if (index === -1) {
      return;
    }

    update(index, {
      ...getValues(`comments.${index}`),
      text: newCommentText.trim(),
    });
  };

  const handleDeleteComment = (commentId: string) => {
    const index = fields.findIndex((comment) => comment.id === commentId);

    if (index === -1) {
      return;
    }

    remove(index);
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
