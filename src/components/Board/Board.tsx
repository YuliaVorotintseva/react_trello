import type { ReactNode } from "react";

import Header from "../Header/Header";

import "./Board.css"

export type MainLayoutPropertiesType = {
    columns: ReactNode[];
}

const MainLayout = ({ columns }: MainLayoutPropertiesType) => (
    <div className="board">
        <Header />
        <div className="board__columns">
            {columns}
        </div>
    </div>
)

export default MainLayout;