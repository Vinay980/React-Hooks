import React, { useEffect, useState } from "react";

function HookUseEffect() {
    const [count, setCount] = useState({
        id: "abc",
        num: 0,
    });

    function inc() {
        setCount((prev) => {
            return {
                ...prev,
                num: prev.num + 1,
            };
        });
    }

    function dec() {
        setCount((prev) => {
            return {
                ...prev,
                num: prev.num - 1,
            };
        });
    }

    const [width, setWidth] = useState(window.innerWidth);
    useEffect(() => {
        console.log("object");
        // setCount({num:5,id:"Hello"})
        window.addEventListener("resize", () => {
            setWidth(window.innerWidth);
        });
    }, [count]);

    return (
        <div>
            <h1>Hello, React!</h1>

            <button onClick={dec}>Dec</button>
            <h1>{count.num}</h1>

            <h1>{width}</h1>
            <button onClick={inc}>Inc</button>
        </div>
    );
}

export default HookUseEffect;
