import React from 'react'
import { FaStar } from "react-icons/fa";
import { addToCart, type CartItem } from '../redux/slices/CartSlice';
import { useAppDispatch } from '../redux/hooks';


interface FoodCardProps{
    item:CartItem;
    handleToaster:()=>void;
}

const FoodCard:React.FC<FoodCardProps> = ({item,handleToaster}) => {

     const dispatch = useAppDispatch();

  return (
    <div key={item.id} className='font-bold w-[250px] bg-white p-5 flex flex-col rounded-lg gap-2'>
<img 
  src={item.img} 
  alt="Veggie Salad" 
  className="w-auto h-[130px] hover:scale-110 cursor-grab transition-all duration-500 ease-in-out"
/>
<div className='text-sm flex justify-between'>
    <h2>{item.name}</h2>
    <span className='text-green-500'>₹{item.price}</span>
</div>
<p className='text-sm font-normal'>{item.desc}</p>
<div className='flex justify-between'>
    <span className='flex justify-center items-center'><FaStar className='mr-1 text-yellow-300' />{item.rating}</span>
    <button className='px-2 py-1 text-white bg-green-400 hover:bg-green-400 rounded-lg text-sm' onClick={()=>dispatch(addToCart(item),
    handleToaster(item.name))}>AddToCart</button>



      
    </div>
    </div>
  )
}

export default FoodCard
