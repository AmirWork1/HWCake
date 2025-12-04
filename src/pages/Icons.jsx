// import React from 'react'
// import { BsAirplaneFill } from "react-icons/bs";
// import { VscRobot } from "react-icons/vsc";
// export default function Icons() {
//   return (
//     <div     className='container'   >
//        <h1>Icons </h1> 
//         <BsAirplaneFill style={{
//             fontSize :"4em",
//             color:"red"
//         }} />
//             <BsAirplaneFill className='display-1 text-success bg-warning p-3 rounded-circle' />
//             <VscRobot className='display-1 text-success bg-warning p-2 rounded-circle'/>
//                 <div>
//                <button className='btn btn-dark mt-3'>Show message</button>
//                  </div>
//       </div>

//   )
// }
import React from 'react'
import { BsAirplaneFill } from "react-icons/bs";
import { VscRobot } from "react-icons/vsc";
import { toast } from 'react-toastify';
import { Tooltip } from 'react-tooltip';
export default function Icons() {
  const onBtnClick = () => {
    toast.success("בדיקה לראות שזה אני")
    toast.error("This is error message")
    toast.info("This is info message")
    toast.warning("This is warning message 33333")
  }
  return (
    <div className='container'>
      <h1>Icons</h1>
      <BsAirplaneFill style={{
        fontSize:"4em",
        color:"red"
        
        }} />
      <BsAirplaneFill className='display-1 text-success bg-warning p-2 rounded-circle' />
      <VscRobot className='display-1 text-success bg-warning p-2 rounded-circle'/>
      <div>
        <button data-tooltip-id="my-tooltip"  data-tooltip-content="Hello world!" onClick={onBtnClick} className='btn btn-dark mt-3'>Show message</button>
      </div>
    </div>
  )
}
// icons list : 
// https://react-icons.github.io/react-icons/icons/bs/
// https://fkhadra.github.io/react-toastify/introduction/  - אתר לבדיקות עיצוב מאיפה יבואו ההדועות  - 