import React, { useEffect, useState } from "react";
import FoodData from "../data/FoodData";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { updateCategory } from "../redux/slices/Category";

const CategoryMenu = () => {
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setselectedcategory] = useState<string>("All");
  console.log("selected", selectedCategory);
  const serachitem = useAppSelector((state) => state.search.search);

  const dispatch = useAppDispatch();

  const listUniqueCategory = () => {
    const category = ["All", ...new Set(FoodData.map((item) => item.category))];
    setCategories(category);
  };

  useEffect(() => {
    listUniqueCategory();
  }, [serachitem]);

  useEffect(() => {
    let filter = FoodData;
    if (selectedCategory !== "All") {
      filter = filter.filter((item) => item.category === selectedCategory);
      console.log('filter',filter)
      
    } 

     if(serachitem.trim()!==" "){
         filter = filter.filter((item) => item.name.toLowerCase().includes(serachitem.toLowerCase()));
         console.log("vasu",filter)
     }
      
    dispatch(updateCategory(filter));

  }, [selectedCategory,serachitem]);

  return (
    <div className="mx-6 ">
      <h3 className="text-xl font-semibold">Find the best Food</h3>
      <div className="my-5 flex gap-5 overflow-x-scroll scroll-smooth lg:overflow-x-hidden">
        {categories.map((item, index) => (
          <button
            key={index}
            className={`px-3 py-2 font-bold rounded-lg ${
              selectedCategory === item
                ? "bg-green-600 text-white"
                : " bg-gray-200  hover:bg-green-600 hover:text-white"
            }`}
            onClick={() => setselectedcategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryMenu;
