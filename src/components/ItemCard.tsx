import React from 'react'
import { GoPlus } from "react-icons/go";
import { FiMinus } from "react-icons/fi";
import { MdDelete } from "react-icons/md";
import { useAppDispatch } from '../redux/hooks';
import { decreaseQuantity, increaseQuantity, removeToCart, type CartItem } from '../redux/slices/CartSlice';
import toast from 'react-hot-toast';

interface ItemCardProps {
  item: CartItem,
  key:number


}

const ItemCard:React.FC<ItemCardProps> = ({item}) => {
    const dispatch=useAppDispatch();
  return (
    <div  className='flex gap-2 shadow-md p-3 rounded-lg  mb-3  relative'>
<MdDelete 
  onClick={() => {
    dispatch(removeToCart({ id: item.id }));
    toast(`${item.name} removed!`, {
      icon: '🗑️',
    });
  }}
  className="absolute right-5 top-3 cursor-pointer text-gray-700" 
/>

        <img src={item?.img} alt='image' className='w-[50px] h-[50px]'/>
     <div className='leading-5'>
             <h2 className='text-gray-600 font-bold'>{item.name.length>20?`${item.name.slice(0,15)}...`:item.name}</h2>

            <div className='flex justify-between align-center  w-100'>
                <span className='text-green-500 font-bold'>₹{item.price}</span>
                <div className='flex gap-2 justify-center text-center absolute right-7'>
         
             <FiMinus  onClick={()=>item.qyt>1?dispatch(decreaseQuantity({id:item.id})):0} className='border-2 border-gray-600 text-gray-600  hover:text-white hover:bg-green-600 hover:border-none rounded-md p-1 text-xl transition-all ease-linear cursor-pointer'/>
            <span>{item.qyt}</span>
               <GoPlus onClick={()=>item.qyt>=1?dispatch(increaseQuantity({id:item.id})):0} className='border-2 border-gray-600 text-gray-600  hover:text-white hover:bg-green-600 hover:border-none rounded-md p-1 text-xl transition-all ease-linear cursor-pointer'/>
            </div>
            </div>
        </div> 
    </div>
  )
}

export default ItemCard
