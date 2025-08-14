import type { IColumn } from "./components/Column/Column";

export interface IUser {
    id: string;
    name: string;
}

export interface IBoard {
    columns: IColumn[];
}

export const getUser = (): IUser | null => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
}

export const saveUser = (user: IUser) => {
    localStorage.setItem("user", JSON.stringify(user));
}

export const getBoard = (): IBoard => {
    const board = localStorage.getItem("board");
    if (board) return JSON.parse(board);

    const mockBoard: IBoard = {
        columns: [
            { id: "0", title: "TODO", cards: [] },
            { id: "1", title: "In Progress", cards: [] },
            { id: "2", title: "Testing", cards: [] },
            { id: "3", title: "Done", cards: [] }
        ]
    };

    saveBoard(mockBoard);
    return mockBoard;
}

export const saveBoard = (board: IBoard) => {
    localStorage.setItem("board", JSON.stringify(board));
}
