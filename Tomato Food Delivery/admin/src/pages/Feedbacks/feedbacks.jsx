/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react'
import '../../pages/Orders/Orders.css'
import {toast} from "react-toastify"
import axios from "axios"
import {assets} from "../../assets/assets"

// eslint-disable-next-line react/prop-types
const Feedback = ({url}) => {

  const [feedback,setFeedback] = useState([]);

  const fetchAllFeedback = async () => {
    const response = await axios.get(url+"/api/feedback/list");
    if (response.data.success){
      setFeedback(response.data.data);
      console.log(response.data.data);
    }
    else{
      toast.error("Error")
    }
  }


  const removefeedback = async(name) => {
    const response = await axios.post(`${url}/api/feedback/remove`,{id:name});
    await fetchAllFeedback();
    if (response.data.success){
      toast.success(response.data.message)
    }
    else{
      toast.error("Error")
    }
  }

useEffect(()=>{
  fetchAllFeedback();
},[])


return (
  <div className='list add flex-col'>
    <p>Feedback Page</p>
  <div className="list-table">
    <div className="list-table-format title">
      <b>Name</b>
      <b>Email</b>
      <b>Rating</b>
      <b>Feedback</b>
    </div>
    {feedback.map((feedback,index)=>{
      return (
        <div key={index} className='list-table-format'>
          <p>{feedback.name}</p>
          <p>{feedback.email}</p>
          <p>{feedback.rating}</p>
          <p>{feedback.feedback}</p>
          <p onClick={()=>removefeedback(feedback._name)} className='cursor'>X</p>
        </div>
      )
    })}
  </div>
  </div>
)
}


export default Feedback;