import { useState } from "react";

function TodoItem({ text }) {
    return <li>{text}</li>;
}

function Exercise2() {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);

    const addTask = () => {
        if (task.trim() !== "") {
            setTasks([...tasks, task]);
            setTask("");
        }
    };

    return (
        <div>
            <h2>Bài 2: Danh sách công việc</h2>
            <input
                type="text"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder="Nhập công việc"
            />
            <button onClick={addTask}>Thêm</button>

            <ul>
                {tasks.map((t, index) => (
                    <TodoItem key={index} text={t} />
                ))}
            </ul>
        </div>
    );
}

export default Exercise2;
