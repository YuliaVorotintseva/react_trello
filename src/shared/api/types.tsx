export interface UserProps {
    id: string;
    name: string;
}

export interface CommentProps {
    id: string;
    text: string;
    author: string;
    createdData: Date;
    handleUpdate?: (updatedCommentId: string, updatedText: string) => void;
    handleDelete?: (commentId: string) => void;
}

export interface CardProps {
    id: string;
    columnId: string;
    title: string;
    description: string;
    author: string;
    comments: CommentProps[];
}

export interface ColumnProps {
    id: string;
    title: string;
    cards: CardProps[];
    handleSelectCard?: (card: CardProps) => void;
    handleAddCard?: (columnId: string) => void;
    handleChangeColumnTitle?: (columnId: string, newColumnTitle: string) => void;
}

export interface BoardProps {
    columns: ColumnProps[];
}