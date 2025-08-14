import Header from "../Header/Header";

import type { IBoard, IUser } from "../../storage";

import "./Board.css"

export type BoardPropertiesType = {
    board: IBoard;
    user: IUser | null;
    handleBoardChange: (board: IBoard) => void;
}

const Board = ({ board, user, handleBoardChange }: BoardPropertiesType) => (
    <div className="board">
        <Header />
        <div className="board__columns">
            {user?.name}
        </div>
    </div>
)

export default Board;