import { useEffect, type FC } from "react";

import { Comment } from "../../Comment/Comment";
import { CommentCreator } from "../../Comment/CommentCreator/CommentCreator";
import { TitleEditor } from "../../../utils/TitleEditor/TitleEditor";
import { DescriptionEditor } from "../../../utils/DescriptionEditor/DescriptionEditor";
import { useSelectedCardActions } from "../../../utils/hooks/useSelectedCardActions";
import type { CardProps } from "../../../shared/api/types";

import styles from "./SelectedCard.module.css"

export type SelectedCardPropsType = {
    card: CardProps;
    columnTitle: string;
    handleUpdate: (updatedCard: CardProps) => void;
    handleClose: () => void;
    handleDelete: (cardId: string) => void;
}

export const SelectedCard: FC<SelectedCardPropsType> = ({
    card, columnTitle,
    handleUpdate, handleClose, handleDelete
}: SelectedCardPropsType) => {
    const {
        currentCard,
        handleChangeTitle,
        handleChangeDescription,
        handleAddComment,
        handleUpdateComment,
        handleDeleteComment
    } = useSelectedCardActions(card, handleUpdate);

    useEffect(() => {
        const handleKeydown = (event: KeyboardEvent) => {
            if (event.key === "Escape") handleClose();
        };

        window.addEventListener("keydown", handleKeydown);
        return () => window.removeEventListener("keydown", handleKeydown);
    }, [handleClose]);

    return (
        <div className={styles.overlay}>
            <div className={styles.modal__selected_card}>
                <button className={styles.modal__close_btn} onClick={handleClose}>x</button>
                <div className={styles.modal__header}>
                    <TitleEditor
                        currentText={currentCard.title}
                        handleUpdate={handleChangeTitle}
                    />
                    <br />
                    <p>Column: {columnTitle}</p>
                </div>
                <div className={styles.modal__body}>
                    <p>Author: {currentCard.author}</p>
                    <br />
                    <p>Description:</p>
                    <DescriptionEditor
                        currentText={currentCard.description}
                        handleUpdate={handleChangeDescription}
                    />
                    <br />
                    <h3>Comments: {currentCard.comments.length}</h3>
                    <br />
                    <div className={styles.modal__body_comments}>
                        {
                            currentCard.comments.map(comment => <Comment
                                key={comment.id}
                                id={comment.id}
                                text={comment.text}
                                author={comment.author}
                                createdData={comment.createdData}
                                handleUpdate={handleUpdateComment}
                                handleDelete={handleDeleteComment}
                            />)
                        }
                    </div>
                    <br />
                    <CommentCreator handleAddComment={handleAddComment} />
                </div>
                <br />
                <div className={styles.modal__footer}>
                    <button
                        className={styles.modal__save_btn}
                        onClick={handleClose}
                    >
                        Save
                    </button>
                    <button
                        className={styles.modal__delete_btn}
                        onClick={() => handleDelete(currentCard.id)}
                    >
                        Delete card
                    </button>
                </div>
            </div>
        </div>
    )
}