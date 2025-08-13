import type { ReactNode } from "react";

import "./Table.css"

export type TablePropertiesType = {
    name: string;
    tasks: ReactNode[]
}

const Table = ({ name, tasks }: TablePropertiesType) => {
    return (
        <div className="table">
            <div className="table__header">
                <p>{name}</p>
            </div>
            <div className="table__body">
                {tasks}
            </div>
        </div>
    )
}

export default Table;