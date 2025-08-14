import type { ICard } from "../Card/Card";
import Card from "../Card/Card";
import ColumnEditor from "./ColumnEditor/ColumnEditor";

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
    const handleChangeTitle = (newTitle: string) => handleChangeColumnTitle(id, newTitle);

    return (
        <div className="column">
            <div className="column__header">
                <ColumnEditor title={title} handleChangeTitle={handleChangeTitle} />
            </div>
            <div className="column__body">
                {
                    cards.map(card => <Card
                        key={card.id}
                        card={card}
                        handleOnClick={handleSelectCard}
                    />)
                }
            </div>
            <div className="column__footer">
                <button className="column__header_btn" onClick={() => handleAddCard(id)}>
                    + Add another card
                </button>
            </div>
        </div>
    )
}

export default Column;