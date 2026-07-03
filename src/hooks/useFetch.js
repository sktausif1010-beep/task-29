import { useEffect, useState } from "react";

function useFetch(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getData();
  }, [url]);

  async function getData() {
    setLoading(true);

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }

      const result = await response.json();

      setData(result);
      setError("");
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  }

  return { data, loading, error };
}

export default useFetch;