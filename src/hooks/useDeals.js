import { useEffect, useState } from "react";
import { getDeals } from "../services/dealsService";

const useDeals = (type) => {
  const [deals, setDeals] = useState([]);

  useEffect(() => {
    const data = getDeals(type);
    setDeals(data);
  }, [type]);

  return deals;
};

export default useDeals;