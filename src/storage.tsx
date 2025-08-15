import type { BoardProps, UserProps } from "./shared/api/types";

export const getUser = (): UserProps | null => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
}

export const saveUser = (user: UserProps) => {
    localStorage.setItem("user", JSON.stringify(user));
}

export const getBoard = (): BoardProps => {
    const board = localStorage.getItem("board");
    if (board) return JSON.parse(board);

    const mockBoard: BoardProps = {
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

export const saveBoard = (board: BoardProps) => {
    localStorage.setItem("board", JSON.stringify(board));
}
