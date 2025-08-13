import "./Task.css"

export type TaskPropertiesType = {
    typeName: string;
    description: string;
    text: string;
}

const Task = ({ typeName, description, text }: TaskPropertiesType) => {
    return (
        <div className="task">
            <p>{typeName}</p>
            <p>{description}</p>
            <p>{text}</p>
        </div>
    )
}

export default Task;