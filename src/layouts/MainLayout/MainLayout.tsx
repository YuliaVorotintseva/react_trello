import Header from "../../Header/Header";
import Table from "../../Table/Table";
import Task from "../../Task/Task";

import "./MainLayout.css"

const tasks = [
    <Task
        typeName="Design"
        description="First version"
        text="First version of the design to accept"
    />,
    <Task
        typeName="Design"
        description="First version"
        text="First version of the design to accept"
    />,
    <Task
        typeName="Design"
        description="First version"
        text="First version of the design to accept"
    />
]

const MainLayout = () => (
    <div className="main__layout">
        <Header />
        <div className="main__layout_tables">
            <Table name="TODO" tasks={tasks} />
            <Table name="In Progress" tasks={tasks} />
            <Table name="Testing" tasks={tasks} />
            <Table name="Done" tasks={tasks} />
        </div>
    </div>
)

export default MainLayout;