import type { ICard } from "../Card/Card";
import Card from "../Card/Card";

import "./Column.css"

export interface IColumn {
    id: string;
    title: string;
    cards: ICard[];
    handleSelectCard: (card: ICard) => void;
    handleAddCard: (columnId: string) => void;
    handleChangeColumnTitle: (columnId: string, newColumnTitle: string) => void;
}

const Column = ({
    id, title, cards,
    handleChangeColumnTitle,
    handleAddCard,
    handleSelectCard
}: IColumn) => {
    return (
        <div className="column">
            <div className="column__header">
                <h2>{title}</h2>
            </div>
            <div className="column__body">
                {
                    cards.map(card => <Card
                        id={card.id}
                        columnId={card.columnId}
                        title={card.title}
                        description={card.description}
                        author={card.author}
                        comments={card.comments}
                    />)
                }
            </div>
        </div>
    )
}

export default Column;