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
        handleChangeTitle,
        handleChangeDescription,
        handleAddComment,
        handleUpdateComment,
        handleDeleteComment
    } = useSelectedCardActions(card, handleUpdate);

    useEffect(() => {
        const handleKeydown = (event: KeyboardEvent) => {
            if (event.key === "Esc") handleClose();
        };

        window.addEventListener("keydown", handleKeydown);
        return () => window.removeEventListener("keydown", handleKeydown);
    }, [handleClose]);

    return (
        <div className={styles.overlay}>
            <div className={styles.modal__selected_card}>
                <div className={styles.modal__header}>
                    <TitleEditor
                        currentText={card.title}
                        handleUpdate={handleChangeTitle}
                    />
                    <p>Column: {columnTitle}</p>
                    <button className={styles.modal__close_btn} onClick={handleClose}>x</button>
                </div>
                <div className={styles.modal__body}>
                    <p>Author: {card.author}</p>
                    <DescriptionEditor
                        currentText={card.description}
                        handleUpdate={handleChangeDescription}
                    />
                    <h3>Comments: {card.comments.length}</h3>
                    <div className={styles.modal__body_comments}>
                        {
                            card.comments.map(comment => <Comment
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
                    <CommentCreator handleAddComment={handleAddComment} />
                </div>
                <div className={styles.modal__footer}>
                    <button
                        className={styles.modal__delete_btn}
                        onClick={() => handleDelete(card.id)}
                    >
                        Delete card
                    </button>
                </div>
            </div>
        </div>
    )
}