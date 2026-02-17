import React from 'react'
import { doctorsImage } from '../../../assets/data'

const Departments = () => {
    return (
        <div>
            <div className="flex flex-wrap gap-2">
                {doctorsImage.map((item, index) => (
                    <div key={index} className="card border border-gray-300 w-[250px] rounded-2xl">
                        <img src={item.img} alt={item.heading} className='p-2 rounded-2xl h-50 object-center items-center' />
                        <h4>{item.heading}</h4>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Departments
