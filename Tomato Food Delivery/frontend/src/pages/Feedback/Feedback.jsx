/* eslint-disable react/prop-types */
// eslint-disable-next-line no-unused-vars
import React, { useState, useContext } from 'react'
import './Feedback.css' // Create a new CSS file to style the feedback form
import axios from "axios"
import { StoreContext } from '../../context/StoreContext'
import { toast } from 'react-toastify'

const Feedback = () => {
    const { url } = useContext(StoreContext);
    const [data, setData] = useState({
        name: "",
        email: "",
        rating: 5,
        feedback: ""
    })

    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData(prevData => ({...prevData, [name]: value}));
    }

    const onSubmitHandler = async (event) => {
        event.preventDefault();
        try {
            const response = await axios.post(`${url}/api/feedback/add`, data);
            if (response.data.success) {
                setData({
                    name: "",
                    email: "",
                    rating: 5,
                    feedback: ""
                });
                toast.success(response.data.message);
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            //console.error("Error submitting feedback", error);
            toast.error("Failed to submit feedback");
        }
    }

    return (
        <div className='feedback'>
            <form className='flex-col' onSubmit={onSubmitHandler}>
                <div className="feedback-name flex-col">
                    <p>Name</p>
                    <input onChange={onChangeHandler} value={data.name} type="text" name='name' placeholder='Your name' required />
                </div>
                <div className="feedback-email flex-col">
                    <p>Email</p>
                    <input onChange={onChangeHandler} value={data.email} type="email" name='email' placeholder='Your email' required />
                </div>
                <div className="feedback-rating flex-col">
                    <p>Rating</p>
                    <select onChange={onChangeHandler} value={data.rating} name="rating" className='rating'>
                        {[1, 2, 3, 4, 5].map((num) => (
                            <option key={num} value={num}>{num}</option>
                        ))}
                    </select>
                </div>
                <div className="feedback-message flex-col">
                    <p>Feedback</p>
                    <textarea onChange={onChangeHandler} value={data.feedback} name="feedback" rows="6" placeholder='Your feedback' required></textarea>
                </div>
                <button type='submit' className='feedback-btn'>Submit Feedback</button>
            </form>
        </div>
    )
}

export default Feedback;
