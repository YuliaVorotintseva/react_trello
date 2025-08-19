export interface UserProps {
  id: string;
  name: string;
}

export interface CommentProps {
  id: string;
  text: string;
  author: string;
  createdData: Date;
  onUpdate: (updatedCommentId: string, updatedText: string) => void;
  onDelete: (commentId: string) => void;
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
  onSelectCard: (card: CardProps) => void;
  onAddCard: (columnId: string) => void;
  onChangeColumnTitle: (columnId: string, newColumnTitle: string) => void;
}

export interface BoardProps {
  columns: ColumnProps[];
}
