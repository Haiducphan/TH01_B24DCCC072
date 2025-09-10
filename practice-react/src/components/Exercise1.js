import { useState } from "react";

function Display({ value }) {
    return <h2>Giá trị hiện tại: {value}</h2>;
}

function Exercise1() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h2>Bài 1: Ứng dụng Đếm số</h2>
            <Display value={count} />
            <button onClick={() => setCount(count - 1)}>-</button>
            <button onClick={() => setCount(count + 1)}>+</button>
        </div>
    );
}

export default Exercise1;
