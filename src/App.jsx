import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

function App() {
  const [myProduct, setMyProduct] = useState([])
  useEffect(()=>{
    async function all() {
      let data = await axios.get("https://dummyjson.com/products?limit=100")
      setMyProduct(data.data.products);
      // console.log(data.data.products);
      
 
    }
    all()

  },[]);
 

  return (
    <>
    <div className="py-12">
      <div className="max-w-[1370px] m-auto">
        <div className="flex items-center justify-center flex-wrap gap-x-5 gap-y-5">
          {myProduct.map((items)=>(
            <>
            <div className="w-[280px] bg-gray-200 p-5">
              <img src={items.thumbnail} alt="" />
            <div className="text-center p-4 bg-gray-100">
              <h2 className='text-sm'><span className={"text-lg font-bold"}>Title:</span> {items.title}</h2>
              <h3 className='text-lg'><span className={"text-lg font-bold"}>Price:</span> ${items.price}</h3>
            </div>

            </div>
            
            </>
          ))}

        </div>
      </div>
    </div>
    </>
  )
}

export default App
