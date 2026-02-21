import React from 'react'
import { useNavigate } from "react-router-dom";

const ServiceDetails = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h1 className='text-4xl font-thin mb-3'>
        More Services Coming Soon..
      </h1>

      <h2 className='text-2xl font-thin mb-2'>
        Details..
      </h2>

      <button
        onClick={() => navigate("/service")}
        className='bg-white text-black px-4 py-2 rounded'
      >
        Go Back
      </button>
    </div>
  )
}

export default ServiceDetails;
