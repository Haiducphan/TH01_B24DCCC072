import { useEffect, useState } from "react";

function ClockDisplay({ time }) {
    return <h2>{time.toLocaleTimeString()}</h2>;
}

function Exercise5() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div>
            <h2>Bài 5: Đồng hồ</h2>
            <ClockDisplay time={time} />
        </div>
    );
}

export default Exercise5;
