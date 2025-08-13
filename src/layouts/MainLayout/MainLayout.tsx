import type { ReactNode } from "react";

import Header from "../../Header/Header";

import "./MainLayout.css"

export type MainLayoutPropertiesType = {
    columns: ReactNode[];
}

const MainLayout = ({ columns }: MainLayoutPropertiesType) => (
    <div className="main__layout">
        <Header />
        <div className="main__layout_columns">
            {columns}
        </div>
    </div>
)

export default MainLayout;