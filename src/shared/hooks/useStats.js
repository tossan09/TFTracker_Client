import { useEffect, useState } from "react";

export function useStats() {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://tftracker.com.br:7032/api/stats/patch")
      .then((res) => res.json())
      .then(setStats)
      .catch((err) => console.error("Erro ao buscar stats:", err))
      .finally(() => setLoading(false));
  }, []);

  return { stats, loading };
}
