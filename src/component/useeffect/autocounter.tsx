import React, { useState, useEffect } from "react";

export default function AutoCounter() {
    const [count, setCount] = useState(0);
    const [isActive, setIsActive] = useState(false);
    const [speed, setSpeed] = useState(1000);
    useEffect(() => {
        if (isActive) {
            const interval = setInterval(() => {
                setCount((prevCount) => prevCount + 1)
            }, speed);
            return () => clearInterval(interval);
        }
    }, [isActive]);
    const handleSpeedIncrease = () => {
        setSpeed(speed - 500);
    }
    const handleSpeedDecrease = () => {
        setSpeed(speed + 500);
    }
    return (
        <div className="max-auto flex flex-col text-center justify-center p-4 border-2 border-black m-4 rounded-lg shadow-lg">
            <h1>Auto Counter: {count}</h1>
            <div className="flex flex-row gap-2 justify-center">
                <label className="mr-4">Speed: {speed / 1000} sec </label>
                {!isActive && (
                    <>
                        <button className="bg-green-500 p-2" onClick={handleSpeedDecrease}>+</button>
                        <button className="bg-red-500 p-2" onClick={handleSpeedIncrease}>-</button>
                    </>
                )}

            </div>
            <button className="bg-green-600 w-[150px] mx-auto p-4 text-2xl text-white font-bold mt-6"
                onClick={() => {
                    setIsActive(true)
                }}>
                start
            </button>
            <button className="bg-red-600 w-[150px] mx-auto p-4 text-2xl text-white font-bold mt-6" onClick={() => {
                setIsActive(false)
            }}>Stop</button>
            {!isActive && (
                <button className="bg-blue-600 w-[150px] mx-auto p-4 text-2xl text-white font-bold mt-6"
                    onClick={() => {
                        setCount(0)
                    }}>
                    Reset
                </button>
            )}


        </div>
    )
}