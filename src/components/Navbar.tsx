import React from 'react'
import FoodData from '../data/FoodData'
import { useAppDispatch, useAppSelector } from '../redux/hooks'
import { updateCategory } from '../redux/slices/Category';
import { UpdateSearch } from '../redux/slices/SearchSlice';

const Navbar = () => {
  const dispatch=useAppDispatch();

const inputHandler=(e)=>{
  e.preventDefault();
  console.log(e.target.value);
  dispatch(UpdateSearch(e.target.value))

  // const filteredSearch=FoodData.filter((item)=>item.name.toLowerCase().includes(e.target.value.toLowerCase()));
  //     dispatch(updateCategory(filteredSearch))
  
}

  return (
    <nav className='flex flex-col lg:flex-row justify-between mx-6 py-3 mb-10'>
        <div>
            <h3 className='text-xl font-bold text-gray-600'>{new Date().toUTCString().slice(0,16)}</h3>
            <h1 className='text-2xl font-bold'>Flavaro Foods</h1>

        </div>
        <div>
            <input 
            type='search'
            name='search'
            placeholder='Search here..'
            autoComplete='off'
            className='p-3 border border-gray-400 text-sm  rounded-lg  outline-none w-full lg:w-[25vw]'
            onChange={inputHandler}
            
            
            
            
            />

        </div>
    </nav>
  )
}

export default Navbar
