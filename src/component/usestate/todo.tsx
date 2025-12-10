import React, { useState } from "react";
export default function Todo() {
    const [task, setTask] = useState<string>("");
    const [toggleinput, setToggleinput] = useState<boolean>(false);
    const [tasklist, setTasklist] = useState<{ text: string, completed: boolean }[]>([]);
    const [editToogle, setEditToggle] = useState<boolean>(false);
    const [editIndex, setEditIndex] = useState<number | null>(null);
    const handleAddTask = () => {
        setToggleinput(!toggleinput);
    }
    const handleEditTask = (index: number) => {
        setTasklist(
            tasklist.map((taskItem, id) => {
                if (id === index) {
                    return { ...taskItem, text: task };
                }
                return taskItem;
            })
        )
    }
    const handleTaskChange = (index: number) => {
        setTasklist(
            tasklist.map((taskItem, id) => {
                if (id === index) {
                    return { ...taskItem, completed: !taskItem.completed };
                }
                return taskItem;
            })
        )
    }
    const handleDeleteTask = (index: number) => {
        setTasklist(tasklist.filter((_, id) => id !== index));
    }
    const handleMoveUpTask = (index: number) => {
        if (index === 0) return; 
        const newTaskList = [...tasklist];
        [newTaskList[index -1],newTaskList[index]]=[newTaskList[index],newTaskList[index -1]];
        setTasklist(newTaskList);
    }
    const handleMoveDownTask = (index: number) => {
        const lastIndex = tasklist.length - 1;
        if (index === lastIndex) return; 
        const newTaskList = [...tasklist];
        [newTaskList[index +1],newTaskList[index]]=[newTaskList[index],newTaskList[index +1]];
        setTasklist(newTaskList);
    }
    return (
        <div className="max-auto flex flex-col text-center justify-center p-4 border-2 border-black m-4 rounded-lg shadow-lg">
            <h1>Todo Component</h1>
            <div className="p-4 border-2 border-black m-4">
                {tasklist.length === 0 && <p className="text-lg font-medium">No tasks available. Please add a task.</p>}
                <ul className="">
                    {tasklist.map((taskItem, index) => (

                        <li key={index} className="text-lg flex flex-row gap-3 font-medium pb-3">
                            <input type="checkbox"
                                checked={taskItem.completed}
                                onChange={() => handleTaskChange(index)}
                                className="mr-2" />
                            {editToogle && editIndex===index?(
                                <>
                                    <input
                                        type="text"
                                        value={task}
                                        onChange={(e) => setTask(e.target.value)}
                                        className="border-2 border-black p-1 rounded"
                                    />
                                    <button
                                        className="bg-green-600 text-white p-1 rounded-lg text-[10px]"
                                        onClick={() => {
                                            handleEditTask(index);
                                            setEditToggle(false);
                                            setTask("");
                                        }}>
                                        Save
                                    </button>
                                </>
                            ):(
                                <>
                                 <span className={taskItem.completed ? "line-through text-gray-500" : "text-black"}>{taskItem.text}</span>
                                  <button
                                className="bg-red-600 text-white p-1 rounded-lg text-[10px]"
                                onClick={() => handleDeleteTask(index)}>
                                Delete
                            </button>
                            <button className="bg-yellow-500 text-black py-1 px-3 rounded-lg text-[12px]" onClick={()=>{
                                setEditIndex(index)
                                setEditToggle(true)
                                setTask(taskItem.text)
                            }}>
                                Edit
                            </button>
                            {index !== 0  && (
                               <button className="bg-blue-600 text-white py-1 px-3 rounded-lg text-[12px]" onClick={() => handleMoveUpTask(index)}>
                                ▲
                            </button>
                            )
                            }
                            {index !== tasklist.length -1 &&(
                                <button className="bg-blue-600 text-white py-1 px-3 rounded-lg text-[12px]" onClick={() => handleMoveDownTask(index)}>
                                ▼
                            </button>
                            )}
                          
                            
                                </>

                            )}
                           
                           

                        </li>
                    ))}
                    {toggleinput && (
                        <li>
                            <input
                                type="text"
                                value={task}
                                onChange={(e) => setTask(e.target.value)}
                                className="border-2 border-black p-2 m-2 rounded"
                            />
                            <button
                                onClick={() => {
                                    setTasklist([...tasklist, { text: task, completed: false }]);
                                    setTask("");
                                    setToggleinput(false);
                                }}
                                className="bg-blue-500 text-white p-2 m-2 rounded"
                            >
                                Add Task
                            </button>
                        </li>
                    )}
                </ul>

            </div>
            <button className="bg-green-600 w-[150px] mx-auto p-4 text-lg font-bold text-white rounded-xl" onClick={handleAddTask}>+ Add Task</button>
            <button className="bg-red-600 w-[150px] mx-auto p-4 text-lg font-bold text-white rounded-xl mt-6" onClick={()=>{
                setTasklist([]);
                setTask("");
                setEditToggle(false);
                setEditIndex(null);
                setToggleinput(false);
            }}>Reset</button>
        </div>
    )
}