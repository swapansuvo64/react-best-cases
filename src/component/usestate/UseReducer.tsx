import React, { useReducer, useState } from "react";

type Task = { text: string; completed: boolean };

type State = {
    tasklist: Task[];
    toggleinput: boolean;
    editToggle: boolean;
    editIndex: number | null;
};

type Action =
    | { type: "ADD_TASK"; payload: string }
    | { type: "DELETE_TASK"; payload: number }
    | { type: "TOGGLE_TASK"; payload: number }
    | { type: "EDIT_TASK"; payload: { index: number; text: string } }
    | { type: "MOVE_UP"; payload: number }
    | { type: "MOVE_DOWN"; payload: number }
    | { type: "TOGGLE_INPUT" }
    | { type: "START_EDIT"; payload: { index: number } }
    | { type: "STOP_EDIT" }
    | { type: "RESET" }

const reducer = (state: State, action: Action): State => {
    switch (action.type) {
        case "ADD_TASK":
            return {
                ...state,
                tasklist: [...state.tasklist, { text: action.payload, completed: false }],
                toggleinput: false,
            };

        case "DELETE_TASK":
            return {
                ...state,
                tasklist: state.tasklist.filter((_, i) => i !== action.payload),
            };

        case "TOGGLE_TASK":
            return {
                ...state,
                tasklist: state.tasklist.map((t, i) =>
                    i === action.payload ? { ...t, completed: !t.completed } : t
                ),
            };

        case "EDIT_TASK":
            return {
                ...state,
                tasklist: state.tasklist.map((t, i) =>
                    i === action.payload.index ? { ...t, text: action.payload.text } : t
                ),
                editToggle: false,
                editIndex: null,
            };

        case "MOVE_UP": {
            if (action.payload === 0) return state;
            const arr = [...state.tasklist];
            [arr[action.payload - 1], arr[action.payload]] = [
                arr[action.payload],
                arr[action.payload - 1],
            ];
            return { ...state, tasklist: arr };
        }

        case "MOVE_DOWN": {
            if (action.payload === state.tasklist.length - 1) return state;
            const arr = [...state.tasklist];
            [arr[action.payload + 1], arr[action.payload]] = [
                arr[action.payload],
                arr[action.payload + 1],
            ];
            return { ...state, tasklist: arr };
        }

        case "TOGGLE_INPUT":
            return { ...state, toggleinput: !state.toggleinput };

        case "START_EDIT":
            return { ...state, editToggle: true, editIndex: action.payload.index };

        case "STOP_EDIT":
            return { ...state, editToggle: false, editIndex: null };
        case "RESET":
            return {
                tasklist: [],
                toggleinput: false,
                editToggle: false,
                editIndex: null,
            };

        default:
            return state;
    }
};

export default function Todo() {
    const [task, setTask] = useState("");
    const [state, dispatch] = useReducer(reducer, {
        tasklist: [],
        toggleinput: false,
        editToggle: false,
        editIndex: null,
    });

    return (
        <div className="max-auto flex flex-col text-center justify-center p-4 border-2 border-black m-4 rounded-lg shadow-lg">
            <h1>Todo Component by reducers</h1>

            <div className="p-4 border-2 border-black m-4">
                {state.tasklist.length === 0 && (
                    <p className="text-lg font-medium">No tasks available. Please add a task.</p>
                )}

                <ul>
                    {state.tasklist.map((item, index) => (
                        <li key={index} className="text-lg flex flex-row gap-3 font-medium pb-3">
                            <input
                                type="checkbox"
                                checked={item.completed}
                                onChange={() => dispatch({ type: "TOGGLE_TASK", payload: index })}
                            />

                            {state.editToggle && state.editIndex === index ? (
                                <>
                                    <input
                                        type="text"
                                        value={task}
                                        onChange={(e) => setTask(e.target.value)}
                                        className="border-2 border-black p-1 rounded"
                                    />
                                    <button
                                        className="bg-green-600 text-white p-1 rounded-lg text-[10px]"
                                        onClick={() =>
                                            dispatch({ type: "EDIT_TASK", payload: { index, text: task } })
                                        }
                                    >
                                        Save
                                    </button>
                                </>
                            ) : (
                                <>
                                    <span className={item.completed ? "line-through text-gray-500" : ""}>
                                        {item.text}
                                    </span>

                                    <button
                                        className="bg-red-600 text-white p-1 rounded-lg text-[10px]"
                                        onClick={() => dispatch({ type: "DELETE_TASK", payload: index })}
                                    >
                                        Delete
                                    </button>

                                    <button
                                        className="bg-yellow-500 text-black py-1 px-3 rounded-lg text-[12px]"
                                        onClick={() => {
                                            dispatch({ type: "START_EDIT", payload: { index } });
                                            setTask(item.text);
                                        }}
                                    >
                                        Edit
                                    </button>

                                    {index !== 0 && (
                                        <button
                                            className="bg-blue-600 text-white py-1 px-3 rounded-lg text-[12px]"
                                            onClick={() => dispatch({ type: "MOVE_UP", payload: index })}
                                        >
                                            ▲
                                        </button>
                                    )}

                                    {index !== state.tasklist.length - 1 && (
                                        <button
                                            className="bg-blue-600 text-white py-1 px-3 rounded-lg text-[12px]"
                                            onClick={() => dispatch({ type: "MOVE_DOWN", payload: index })}
                                        >
                                            ▼
                                        </button>
                                    )}
                                </>
                            )}
                        </li>
                    ))}

                    {state.toggleinput && (
                        <li>
                            <input
                                type="text"
                                className="border-2 border-black p-2 m-2 rounded"
                                value={task}
                                onChange={(e) => setTask(e.target.value)}
                            />

                            <button
                                className="bg-blue-500 text-white p-2 m-2 rounded"
                                onClick={() => {
                                    dispatch({ type: "ADD_TASK", payload: task });
                                    setTask("");
                                }}
                            >
                                Add Task
                            </button>
                        </li>
                    )}
                </ul>
            </div>

            <button
                className="bg-green-600 w-[150px] mx-auto p-4 text-lg font-bold text-white rounded-xl"
                onClick={() => dispatch({ type: "TOGGLE_INPUT" })}
            >
                + Add Task
            </button>
            <button
                className="bg-red-600 w-[150px] mx-auto p-4 text-lg font-bold text-white rounded-xl mt-6"
                onClick={() => dispatch({ type: "RESET" })}
            >
                Reset
            </button>
        </div>
    );
}
