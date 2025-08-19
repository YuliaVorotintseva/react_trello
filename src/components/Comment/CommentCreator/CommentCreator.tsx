import { type FC } from "react";
import { Controller, useForm } from "react-hook-form";

import styles from "./CommentCreator.module.css";

export type CommentCreatorPropsType = {
  handleAddComment: (text: string) => void;
};

type CommentFormData = {
  commentText: string;
};

export const CommentCreator: FC<CommentCreatorPropsType> = ({
  handleAddComment,
}) => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<CommentFormData>({ defaultValues: { commentText: "" } });

  const handleCreateNewComment = (data: CommentFormData) => {
    if (data.commentText.trim()) {
      handleAddComment(data.commentText.trim());
      reset();
    }
  };

  return (
    <div className={styles.creator}>
      <form onSubmit={handleSubmit(handleCreateNewComment)}>
        <Controller
          name="commentText"
          control={control}
          rules={{
            required: "Comment is required",
            validate: (value) =>
              value.trim().length > 0 || "Comment cannot be empty",
          }}
          render={({ field }) => (
            <textarea
              {...field}
              className={styles.comment__creator_textarea}
              placeholder="Write your comment here"
            />
          )}
        />
        <button
          className={styles.creator__save_btn}
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Saving..." : "Save comment"}
        </button>
      </form>
    </div>
  );
};
