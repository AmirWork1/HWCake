import React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify';
import { Tooltip } from 'react-tooltip';
import { VscHeart } from "react-icons/vsc";
export default function HomeWork() {

    const { register, handleSubmit, formState: { errors }, getValues} = useForm();
    
    const onSub = (bodyData) => {
    delete bodyData.phone2; 
    console.log(bodyData)
     toast.success("Order received successfully!")
  }

     return (
    <div className='container'>
      <h2>Order Cake</h2>
      
      <form onSubmit={handleSubmit(onSub)} className='col-md-6'>
       
        <label>Name:</label>
        <input {...register("user",{required:true,pattern: /^[A-Za-z]{2,}$/})} type="text" className='form-control' />
        {errors.user && <div className='text-danger'>* Enter valid name (min 2 chars in En)</div>}
      
         
        <label data-tooltip-id="my-tooltip"  data-tooltip-content="Enter israly number " > Phone:</label>
        <input {...register("phone",{required:true, pattern: /^[0-9\-.,]{9,}$/})} type="tel" className='form-control' />
        {errors.phone && <div className='text-danger'>* Enter valid number (min 9 chars) Enter israly number<VscHeart /></div>}
       
        <label>Phone again:</label>
        <input {...register("phone2",{required:true,validate:(value)=>value==getValues("phone")})} type="tel" className='form-control' />
        {errors.phone2 && <div className='text-danger'>* Phone not match</div>}
        
         <label>Mail:</label>
        <input  {...register("email",{required:true,pattern:/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i})}type="text" className='form-control' />
         {errors.email &&<div className='text-danger'>* Enter valid eamil </div>}
        <select {...register("cake",{required:true,validate:(value)=>value!=="cohes"})} className='form-control mt-3'>
            <option value="cohes">בחר עוגה</option>
            <option value="vanilla">Vanilla</option>
            <option value="redvelvet">Red Velvet</option>
            <option value="carrot">Carrot</option>


        </select>
            {errors.cake && <div className='text-danger'>* Please choose a cake</div>}
        
        <button   className='btn btn-dark mt-3'>Order</button>
      </form>
    </div>
  )
}
