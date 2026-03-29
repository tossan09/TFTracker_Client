import { useEffect, useState } from "react";

export function useStatsComp(compName) {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!compName) {
      setStats([]);
      setLoading(false);
      return;
    }

    const fetchStats = async () => {
      try {
        const res = await fetch(
          `https://localhost:7032/api/stats/comp/${compName}`,
        );
        const data = await res.json();
        setStats(data);
      } catch (err) {
        console.error("Erro ao buscar stats da comp:", err);
        setStats([]);
      } finally {
        setLoading(false);
      }
    };

    setLoading(true);
    fetchStats();
  }, [compName]);

  return { stats, loading };
}
