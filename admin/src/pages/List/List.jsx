import React, { useEffect } from 'react'
import "./List.css"
import axios from 'axios'
import { useState } from 'react'
import { toast } from 'react-toastify';

const List = ({ url }) => {

    const [list, setList] = useState([]);

    const fetchList = async () => {
        try {
            const response = await axios.get(`${url}/api/food/all`);
            console.log("Response:", response.data);
            if (response.data) {
                setList(response.data);
            } else {
                toast.error("Failed to fetch food list");
            }
        } catch (error) {
            console.error("Error fetching list:", error);
            toast.error("Failed to fetch food list");
        }
    };

    const removeFood = async (foodId) => {
        try {
            const response = await axios.delete(`${url}/api/food/delete/${foodId}`);
            await fetchList();
            toast.success("Food removed successfully");
        } catch (error) {
            console.error("Error removing food:", error);
            toast.error("Failed to remove food");
        }
    };

    useEffect(() => {
        fetchList();
    }, []);

    return (
        <div className='list add flex-col'>
            <p>All Foods List</p>
            <div className="list-table">
                <div className="list-table-format title">
                    <b>Image</b>
                    <b>Name</b>
                    <b>Category</b>
                    <b>Price</b>
                    <b>Action</b>
                </div>
                {list.map((item, index) => {
                    return (
                        <div key={index} className="list-table-format">
                            <img src={`${url}/images/${item.image}`} alt={item.name} />
                            <p>{item.name}</p>
                            <p>{item.category}</p>
                            <p>${item.price}</p>
                            <button onClick={() => removeFood(item._id)} className="cursor">X</button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default List