import React, { useState, useEffect, useRef,useMemo } from "react";
const url = "https://dummyjson.com/users"
export default function Users() {
    const [users, setUsers] = useState([]);
    const [limit, setLimit] = useState(5);
    const [skip, setSkip] = useState(0);
    const [loading, setLoading] = useState(false);

    //console.log("users", users)
    const loadingRef = useRef(null)
    const cacheRef =useRef({})

    useEffect(() => {
        const fetchUsers = async () => {
            if(cacheRef.current[skip]){
                setUsers(cacheRef.current[skip])
                return;
            }
            setLoading(true)
            try {
                console.log(skip);
                const response = await fetch(`${url}?limit=${limit}&skip=${skip}`);
                const data = await response.json();

                setUsers(prevUsers => [...prevUsers, ...data.users])
                cacheRef.current[skip]=data.users

                console.log(data.users);

            } catch (error) {
                console.log(error);
            }
            setLoading(false)
        }
        fetchUsers();

    }, [limit, skip]);


    useEffect(() => {
        const handleScroll = () => {
                const el=loadingRef.current
                if(!el) return;
                const scrollTop = loadingRef.current.scrollTop;
                const scrollHeight = loadingRef.current.scrollHeight;
                const clientHeight = loadingRef.current.clientHeight;
                if (scrollHeight + clientHeight >= scrollHeight - 10) {
                    if (!loading) {
                        setSkip(prevSkip => prevSkip + limit)
                    }
                }

            
        }
        const scrolldiv = loadingRef.current
        scrolldiv.addEventListener('scroll', handleScroll)
        return () => {
            scrolldiv.removeEventListener('scroll', handleScroll)
        }
    }, [loading])

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-6">Users</h1>

            {loading && <p className="text-lg">Loading...</p>}

            <div ref={loadingRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 h-[80vh] overflow-y-scroll">
                {users.map((user) => (
                    <div
                        key={`${user.firstName}-${user.id}`}
                        className="bg-white shadow-md rounded-xl p-5 border hover:shadow-xl transition-all"
                    >
                        <div className="flex items-center gap-4">
                            <img
                                src={user.image}
                                alt={user.firstName}
                                className="w-20 h-20 rounded-full border shadow-sm"
                            />
                            <div>
                                <h2 className="text-xl font-semibold">
                                    {user.firstName} {user.lastName}
                                </h2>
                                <p className="text-gray-500">{user.gender}</p>
                            </div>
                        </div>

                        <div className="mt-4 space-y-1 text-gray-700">
                            <p><strong>Email:</strong> {user.email}</p>
                            <p><strong>Phone:</strong> {user.phone}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className="text-center py-4">{loading && "Loading..."}</div>

        </div>

    )
}