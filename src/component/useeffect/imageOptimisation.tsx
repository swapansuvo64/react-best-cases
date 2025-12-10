import React,{useState,useEffect} from "react";
import axios from "axios";
const imgurl="https://picsum.photos/v2/list";
interface Data {
    id: number;
    download_url: string;
}
export default function Gallary(){
    const [data,setData]=useState<Data[]>([]);
    const [loading,setLoading]=useState(true);
    const [page,setPage]= useState(1);
    const [limit,setLimit]=useState(20)
    useEffect(()=>{
        const fetchData=async()=>{
            setLoading(true);
            try{
                const response=await axios.get(`${imgurl}?page=${page}&limit=${limit}}`);
                setData(response.data);
                setLoading(false);
                console.log(response.data);

            }catch (error){
                console.log(error);
            }
        }
        fetchData();
    },[page,limit])

    return(
        <div>
            <h1>Gallary</h1>
            {
                loading?(
                    <p>Loading...</p>
                ):(
                    <div className="grid grid-cols-3">
                        {
                           data.map((data )=>(
                            <div key={data.id} className="w-full h-full" >
                                <img src={data.download_url} width={150} height={150} loading="lazy" />
                            </div>
                           ))
                        }
                    </div>
                    
                    

                    
                )      
            }

        </div>
    )
}