import React, { useState } from 'react'
import { IoMdClose } from "react-icons/io";
import ItemCard from './ItemCard';
import { FaShoppingCart } from "react-icons/fa";
import { useAppSelector } from '../redux/hooks';
import type { CartItem } from '../redux/slices/CartSlice';
import { toast, Toaster } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

interface CartProps{
    item:CartItem
}

const Cart:React.FC<CartProps> = () => {
    const[activeCart,setActiveCart]=useState<boolean>(false);
     const CartItems = useAppSelector(state => state.cart.cart);
     const totalquantity=CartItems.reduce((totalqrt,item)=>item.qyt+totalqrt,0)
      const total = useAppSelector(state => state.cart.total);
      const navigate=useNavigate();
  return (
    <div>
         <Toaster position="top-center" reverseOrder={false} />
    <div className={`fixed right-0 top-0  w-full  lg:w-[20vw] h-full bg-white p-5 ${activeCart?"translate-x-0":"translate-x-full"} transition-all duration-500 z-50 `}>
      <div className='flex justify-between items-center my-3'>
        <span className='text-xl font-bold text-gray-800'>My Order</span>
        <IoMdClose onClick={()=>setActiveCart(!activeCart)} className='border-2 border-gray-600 text-gray-600 rounded-md font-bold text-xl p-1 hover:text-red-400 hover:border-red-400 cursor-pointer'/>
    </div>
   <div className="h-[500px] overflow-y-50 overflow-x-hidden scroll-smooth ">
  {CartItems.length > 0 ? (
    CartItems.map((item) => (
      <ItemCard key={item.id} item={item} />
    ))
  ) : (
    <h2 className="text-center text-gray-800 text-xl font-bold">
      Your cart is empty...
    </h2>
  )}
</div>



    

    <div className='absolute bottom-0 bg-white'>
        {CartItems.length>0 &&   <div>
        <h3 className='font-semibold text-gray-800'>Items:{totalquantity}</h3>
        <h3 className='font-semibold text-gray-800'>Total Amount:{total}</h3>
        <hr className='w-[90vw] lg:w-[18vw] my-2' />
        </div>}
      
        <button onClick={()=>navigate('/success')} className='bg-green-400 font-bold px-3 py-3 text-white rounded-lg w-[90vw] lg:w-[18vw] mb-5'>CheckOut</button>
    </div>
    </div>
    <FaShoppingCart onClick={()=>setActiveCart(!activeCart)} className={`fixed mx-1 right-1 bottom-4 rounded-full bg-white shadow-md text-5xl p-3 ${totalquantity>0 ? "animate-bounce delay-500 transition-all": " "}`} />
  


    </div>
  )
}

export default Cart
