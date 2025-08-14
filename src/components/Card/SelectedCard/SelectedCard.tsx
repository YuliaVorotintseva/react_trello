import { useEffect, useState } from "react";

import { getUser } from "../../../storage";
import type { ICard } from "../Card";
import type { IComment } from "../../Comment/Comment";
import Comment from "../../Comment/Comment";

import "./SelectedCard.css"

export type SelectedCardPropertiesType = {
    card: ICard;
    columnTitle: string;
    handleUpdate: (updatedCard: ICard) => void;
    handleClose: () => void;
    handleDelete: (cardId: string) => void;
}

const SelectedCard = ({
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

    const handleDeleteCurrentCard = () => handleDelete(currentCard.id);

    const handleAddComment = (text: string) => {
        const newComment: IComment = {
            id: Date.now().toString(),
            text,
            author: getUser()?.name || "Any user",
            createdData: new Date(Date.now())
        };

        const updatedCard: ICard = {
            ...currentCard,
            comments: [...currentCard.comments, newComment]
        }

        setCurrentCard(updatedCard);
        handleUpdate(updatedCard);
    }

    const handleUpdateComment = (updatedComment: IComment) => {
        const updatedCard: ICard = {
            ...currentCard,
            comments: currentCard.comments.map(comment =>
                comment.id === updatedComment.id ? updatedComment : comment)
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

    return (
        <div className="overlay">
            <div className="modal__selected_card">
                <div className="modal__header">
                    <h2>{currentCard.title}</h2>
                    <h3>Column: {columnTitle}</h3>
                    <button className="modal__close_btn" onClick={handleClose}>x</button>
                </div>
                <div className="modal__body">
                    <p>Author: {currentCard.author}</p>
                    <p>{currentCard.description}</p>
                    <div className="modal__body_comments">
                        {
                            currentCard.comments && currentCard.comments.map(comment => <Comment
                                id={comment.id}
                                text={comment.text}
                                author={comment.author}
                                createdData={comment.createdData}
                            />)
                        }
                    </div>
                </div>
                <div className="modal__footer">
                    <button
                        className="modal__delete_btn"
                        onClick={() => handleDelete(currentCard.id)}
                    >
                        Delete card
                    </button>
                </div>
            </div>
        </div>
    )
}

export default SelectedCard;