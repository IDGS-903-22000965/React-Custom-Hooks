import { useState } from "react";

export const useArray = (initialValue = []) => {
  const [array, setArray] = useState(initialValue);

  const add = (item) => {
    setArray((prevArray) => [...prevArray, item]);
  };

  const removeById = (id) => {
    setArray((prevArray) => prevArray.filter((item) => item.id !== id));
  };

  const clear = () => {
    setArray([]);
  };

  return [array, { add, removeById, clear }];
};
