import React, { useEffect, useState } from "react";
import axios from "axios";
const url = "https://extinct-api.herokuapp.com/api/v1/animal/"
export default function Api() {
    const [data, setData] = useState([]);
    const [reload, setReload] = useState(0);
    const [loading, setLoading] = useState(true);
    // console.log(data)
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const response = await axios.get(url);
                setData(response.data.data);
                setLoading(false);
                // console.log(response.data.data);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        }
        fetchData();

    }, [reload]);

    return (
        <div>
            <h1>Animal</h1>
            {loading ? (
                <p>Loading...</p>
            ) : (
                
                    data.map((item: any) => (
                        <div>
                            <p>{item.binomialName}</p>
                            <img src={item.imageSrc} width={150} />

                        </div>
                    )
                    )
                
            )}

            <div>
                <button className="bg-blue-300" onClick={() => {
                    setReload((prev) => prev + 1)
                }}>Next</button>
            </div>
        </div>
    )
}