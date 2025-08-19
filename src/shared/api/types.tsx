export interface UserProps {
  id: string;
  name: string;
}

export interface CommentProps {
  id: string;
  text: string;
  author: string;
  createdData: string;
  onUpdate: (commentId: string, newCommentText: string) => void;
  onDelete: (commentId: string) => void;
}

export interface SerializableComment {
  id: string;
  text: string;
  author: string;
  createdData: string;
}

export interface CardProps {
  id: string;
  columnId: string;
  title: string;
  description: string;
  author: string | undefined;
  comments: Array<CommentProps | SerializableComment>;
}

export interface ColumnProps {
  id: string;
  title: string;
  cards: CardProps[];
  onSelectCard: (card: CardProps) => void;
}

export interface SerializableColumn {
  id: string;
  title: string;
  cards: CardProps[];
}

export interface BoardProps {
  columns: Array<ColumnProps | SerializableColumn>;
}
