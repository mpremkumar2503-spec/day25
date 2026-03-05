import { useState, useEffect } from "react";

export default function useFetch(url) {

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchData = async () => {
      const res = await fetch(url);
      const result = await res.json();
      setData(result);
      setLoading(false);
    };

    fetchData();

  }, [url]);

  return { data, loading };
}