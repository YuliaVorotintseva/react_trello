import type { ColumnProps } from "../../components/Column/Column";
import type { CommentProps } from "../../components/Comment/Comment";

export interface IUser {
  id: string;
  name: string;
}

export interface IComment {
  id: string;
  text: string;
  author: string;
  createdData: string;
}

export interface ICard {
  id: string;
  columnId: string;
  title: string;
  description: string;
  author: string | undefined;
  comments: Array<CommentProps | IComment>;
}

export interface IColumn {
  id: string;
  title: string;
  cards: ICard[];
}

export interface IBoard {
  columns: Array<ColumnProps | IColumn>;
}
