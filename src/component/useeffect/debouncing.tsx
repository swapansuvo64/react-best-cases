import React, { useState, useEffect } from "react";
import axios from "axios";
const apiUrl = "https://dummyjson.com/users/search"
interface User {
    id: number;
    firstName: string;
    lastName: string;
}
export default function Debouncing() {
    const [query, setQuery] = useState('');
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    const [debouncing, setDebouncing] = useState<any>('');

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncing(query);
        }, 500);
        return () => clearTimeout(handler);

    },[query]);

    useEffect(() => {
        if(!debouncing){
            setUsers([]);
            return;
        }
        const fetchData = async () => {
            setLoading(true);
            try {
                const response = await axios.get(`${apiUrl}?q=${debouncing}`);
                setUsers(response.data.users);
                setLoading(false);
            } catch (error) {
                console.log(error);
                setLoading(false);
            }
        }
        fetchData();
    }, [debouncing]);

    return (
        <div className="max-w-md mx-auto p-4 border-2 border-gray-300 m-4 rounded-lg shadow-lg">
            <h1 className="text-2xl font-bold text-center mb-4">Debouncing</h1>
            <div>
                <input type="text" className="border-2 border-gray-300 text-black w-full p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by names"
                />
            </div>
            {loading ? (
                <p>Loading...</p>
            ) : (
                <ul className="mt-4 space-y-2">
                    {users.map((user) => (
                        <li key={user.id} className="p-2 border rounded-md bg-gray-50">
                            {user.firstName} {user.lastName}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}