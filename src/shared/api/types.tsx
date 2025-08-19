export interface UserProps {
  id: string;
  name: string;
}

export interface CommentProps {
  id: string;
  text: string;
  author: string;
  createdData: Date;
  onUpdate: (commentId: string, newCommentText: string) => void;
  onDelete: (commentId: string) => void;
}

export interface CardProps {
  id: string;
  columnId: string;
  title: string;
  description: string;
  author: string | undefined;
  comments: CommentProps[];
}

export interface ColumnProps {
  id: string;
  title: string;
  cards: CardProps[];
  onSelectCard: (card: CardProps) => void;
}

export interface BoardProps {
  columns: ColumnProps[];
}
