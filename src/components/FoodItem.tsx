import React from "react";
import FoodCard from "./FoodCard";
import FoodData from "../data/FoodData";
import toast, { Toaster } from "react-hot-toast";
import { useAppSelector } from "../redux/hooks";

const handleToaster = (name) => {
  const displayName = name.length > 20 ? `${name.slice(0, 20)}...` : name;
  return toast.success(`Added :${displayName}`);
};

const FoodItem: React.FC = () => {
  const categoryItem=useAppSelector((state)=>state.Category.categories);
  console.log("cat",categoryItem)
  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <div className="flex flex-wrap gap-10 justify-center items-center my-10 lg:justify-start mx-5">
        {categoryItem.map((item) => {
          return <FoodCard key={item.id} item={item} handleToaster={handleToaster} />;
        })}
      </div>
    </>
  );
};

export default FoodItem;
