import { useEffect, useState } from "react";

import { getUser } from "../../../storage";
import type { ICard } from "../Card";
import { Comment, type IComment } from "../../Comment/Comment";
import { CommentCreator } from "../../Comment/CommentCreator/CommentCreator";
import { TitleEditor } from "../../../utils/TitleEditor/TitleEditor";
import { DescriptionEditor } from "../../../utils/DescriptionEditor/DescriptionEditor";

import styles from "./SelectedCard.module.css"

export type SelectedCardPropertiesType = {
    card: ICard;
    columnTitle: string;
    handleUpdate: (updatedCard: ICard) => void;
    handleClose: () => void;
    handleDelete: (cardId: string) => void;
}

export const SelectedCard = ({
    card, columnTitle,
    handleUpdate, handleClose, handleDelete
}: SelectedCardPropertiesType) => {
    const [currentCard, setCurrentCard] = useState(card);

    useEffect(() => {
        const handleKeydown = (event: KeyboardEvent) => {
            if (event.key === "Esc") handleClose();
        };

        window.addEventListener("keydown", handleKeydown);
        return () => window.removeEventListener("keydown", handleKeydown);
    }, [handleClose]);

    const handleChangeTitle = (newTitle: string) => {
        const updatedCard: ICard = {
            ...card,
            title: newTitle
        };

        setCurrentCard(updatedCard);
        handleUpdate(updatedCard);
    }

    const handleChangeDescription = (newDescription: string) => {
        const updatedCard: ICard = {
            ...card,
            description: newDescription
        };

        setCurrentCard(updatedCard);
        handleUpdate(updatedCard);
    }

    const handleUpdateComment = (updatedCommentId: string, updatedText: string) => {
        const updatedCard: ICard = {
            ...currentCard,
            comments: currentCard.comments.map(comment =>
                comment.id === updatedCommentId ? { ...comment, text: updatedText } : comment)
        };

        setCurrentCard(updatedCard);
        handleUpdate(updatedCard);
    }

    const handleDeleteComment = (deletedCommentId: string) => {
        const updatedCard: ICard = {
            ...currentCard,
            comments: currentCard.comments.filter(comment => comment.id !== deletedCommentId)
        };

        setCurrentCard(updatedCard);
        handleUpdate(updatedCard);
    }

    const handleAddComment = (text: string) => {
        const newComment: IComment = {
            id: Date.now().toString(),
            text,
            author: getUser()?.name || "Any user",
            createdData: new Date(Date.now()),
            handleUpdate: handleUpdateComment,
            handleDelete: handleDeleteComment
        };

        const updatedCard: ICard = {
            ...currentCard,
            comments: [...currentCard.comments, newComment]
        }

        setCurrentCard(updatedCard);
        handleUpdate(updatedCard);
    }

    return (
        <div className={styles.overlay}>
            <div className={styles.modal__selected_card}>
                <div className={styles.modal__header}>
                    <TitleEditor
                        currentText={currentCard.title}
                        handleUpdate={handleChangeTitle}
                    />
                    <p>Column: {columnTitle}</p>
                    <button className={styles.modal__close_btn} onClick={handleClose}>x</button>
                </div>
                <div className={styles.modal__body}>
                    <p>Author: {currentCard.author}</p>
                    <DescriptionEditor
                        currentText={currentCard.description}
                        handleUpdate={handleChangeDescription}
                    />
                    <h3>Comments: {currentCard.comments.length}</h3>
                    <div className={styles.modal__body_comments}>
                        {
                            currentCard.comments && currentCard.comments.map(comment => <Comment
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
                        onClick={() => handleDelete(currentCard.id)}
                    >
                        Delete card
                    </button>
                </div>
            </div>
        </div>
    )
}