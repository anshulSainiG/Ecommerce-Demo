import React, { use } from "react";
import { useAppSelector } from "../redux/hooks";
import { Navigate } from "react-router-dom";

const ProtectedRouted = ({ element }) => {
  const cardItem = useAppSelector((state) => state.cart.cart);
  return cardItem.length > 0 ? element : <Navigate to={"/"} />;
};

export default ProtectedRouted;
