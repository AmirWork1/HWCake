import React from 'react'
import { useForm} from 'react-hook-form'

export default function Form1() {
     const {  register,  handleSubmit,  formState: { errors },  } = useForm();
     const onuSub = (bodyData)=>{
        console.log( bodyData)
     }
    return (
  <div className='container'>
    <h2>Order form</h2>
      <form onSubmit={handleSubmit(onuSub)} className='col-md-6'>
        <label>Name:</label>
        <input {...register("uesr",{required:true,minLength:2})} type="text" className='form-control' />
        {errors.uesr &&<div className='text-danger'>* Enter valid name (min 2 chars)</div>}
        <label>Phone:</label>
        <input  {...register("phone",{required:true,minLength:7})}type="tel" className='form-control' />
         {errors.phone &&<div className='text-danger'>* Enter valid number (min 9 chars)</div>}
        <label>Mail:</label>
        <input  {...register("email",{required:true,pattern:/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i})}type="text" className='form-control' />
         {errors.email &&<div className='text-danger'>* Enter valid eamil </div>}
        <button className='btn btn-dark mt-3'>Order</button>
      </form>
    </div>
  )
}