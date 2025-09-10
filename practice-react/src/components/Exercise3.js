import { useState } from "react";

function ColorBox({ color }) {
    return (
        <div
            style={{
                width: "200px",
                height: "100px",
                backgroundColor: color,
                marginTop: "10px",
                border: "1px solid black",
            }}
        />
    );
}

function Exercise3() {
    const [color, setColor] = useState("white");

    return (
        <div>
            <h2>Bài 3: Ứng dụng đổi màu nền</h2>
            {["red", "green", "blue", "yellow"].map((c) => (
                <button
                    key={c}
                    onClick={() => setColor(c)}
                    style={{ marginRight: "5px" }}
                >
                    {c}
                </button>
            ))}

            <ColorBox color={color} />
        </div>
    );
}

export default Exercise3;
