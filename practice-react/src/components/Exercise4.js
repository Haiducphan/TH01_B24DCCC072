import { useState } from "react";

function StudentCard({ name, age, className }) {
    const [showDetail, setShowDetail] = useState(false);

    return (
        <div
            style={{
                border: "1px solid #ccc",
                padding: "10px",
                marginBottom: "10px",
                borderRadius: "8px",
            }}
        >
            <h3>{name}</h3>
            <button onClick={() => setShowDetail(!showDetail)}>
                {showDetail ? "Ẩn chi tiết" : "Xem chi tiết"}
            </button>

            {showDetail && (
                <div style={{ marginTop: "10px" }}>
                    <p>Tuổi: {age}</p>
                    <p>Lớp: {className}</p>
                </div>
            )}
        </div>
    );
}

function Exercise4() {
    const students = [
        { name: "Nguyễn Văn A", age: 20, className: "CNTT1" },
        { name: "Trần Thị B", age: 21, className: "CNTT2" },
        { name: "Lê Văn C", age: 19, className: "CNTT3" },
    ];

    return (
        <div>
            <h2>Bài 4: Thẻ thông tin sinh viên</h2>
            {students.map((s, index) => (
                <StudentCard
                    key={index}
                    name={s.name}
                    age={s.age}
                    className={s.className}
                />
            ))}
        </div>
    );
}

export default Exercise4;
