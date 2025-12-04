import axios from 'axios'
import React, { useEffect, useState } from 'react'

export default function Shop() {
    const [list, setList]  =useState ([]);
    const [loading, setLoading] = useState (false);
    useEffect(() => {
        Doapi()
    }, [])
    const Doapi = async () => {
        const url = "http://fs1.co.il/bus/shop.php"
        try {
            setLoading (true);
            const {data}=await axios.get (url);
            console.log (data)
            setList (data)
            setLoading (false);
        } catch (error) {
            console.log("error", error)
        }}
  return (
  <div className='container'>
    {loading && <h2>Loading...</h2>}
      <h2>Shop list:</h2>
      <ul>
         {list.map(item => {
          return (
            <li key={item.id}>{item.name} - {item.price} nis</li>
          )
        })}
      </ul>
    </div>
  )
}
