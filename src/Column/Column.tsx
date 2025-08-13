import type { ReactNode } from "react";

import "./Column.css"

export interface IColumn {
    id: string;
    title: string;
    cards: ReactNode[];
}

const Column = ({ id, title, cards }: IColumn) => {
    return (
        <div className="column">
            <div className="column__header">
                <h2>{title}</h2>
            </div>
            <div className="column__body">
                {cards}
            </div>
        </div>
    )
}

export default Column;