
import React from 'react'
import { useForm } from 'react-hook-form'

export default function Form2() {

  const { register, handleSubmit, formState: { errors }, getValues} = useForm();
// bodyData -> יכיל כג'ייסון את כל האינפוטים והתוכן שלהם
// שעשינו לו ריגקסטר
  const onSub = (bodyData) => {
    delete bodyData.phone2; // למחוק שדה לא רצוי    
    console.log(bodyData)
  }

  return (
    <div className='container'>
      <h2>Order form 2</h2>
      <form onSubmit={handleSubmit(onSub)} className='col-md-6'>
        <label>Name:</label>
        <input {...register("user",{required:true,minLength:2})} type="text" className='form-control' />
        {errors.user && <div className='text-danger'>* Enter valid name (min 2 chars)</div>}
        <label>Phone:</label>
        <input {...register("phone",{required:true,minLength:7})} type="tel" className='form-control' />
        {errors.phone && <div className='text-danger'>* Enter valid number (min 9 chars)</div>}
        <label>Phone again:</label>
        <input {...register("phone2",{required:true,validate:(value)=>value==getValues("phone")})} type="tel" className='form-control' />
        {errors.phone2 && <div className='text-danger'>* Phone not match</div>}
        
        
        
        
        <button className='btn btn-dark mt-3'>Order</button>
      </form>
    </div>
  )
}
