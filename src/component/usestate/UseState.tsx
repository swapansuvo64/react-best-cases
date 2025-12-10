import React, { useState } from 'react'

export default function UseState() {
    const [count,setCount] =useState(0)
    const[alert, setAlert] = useState(false)
    const handleIncrement =() =>{
        setCount(count+1)
        setAlert (false)
    }
    const handleDecrement =() =>{
        if(count>0){
            setCount(count-1)
        } else{
            setAlert(true)
        }
    }   
    return (
        <div className='max-auto flex flex-col text-center justify-center p-4 border-2 border-black m-4 rounded-lg shadow-lg'>
            <h1>Usestate Counter</h1>
            <h3>Counter Value : {count}</h3>
            {alert && <p className='text-red-500'>Counter cannot go below zero</p>}
            <div className='flex flex-row gap-3 justify-center'>
                <button className='bg-blue-500 text-white p-2 m-2 rounded' onClick={handleIncrement}>Increment</button>
                <button className='bg-red-500 text-white p-2 m-2 rounded' onClick={handleDecrement}>Decrement</button>
            </div>
        </div>
    )
}