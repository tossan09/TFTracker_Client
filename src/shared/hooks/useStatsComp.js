import { useEffect, useState } from "react";

export function useStatsComp(compName, patchNumber) {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!compName || !patchNumber) {
      setStats([]);
      return;
    }

    const fetchStats = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `http://tftracker.com.br:7032/api/stats/comp/${compName}/patch/${patchNumber}`,
        );
        const data = await res.json();
        setStats(data);
      } catch (err) {
        console.error("Erro ao buscar stats:", err);
        setStats([]);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [compName, patchNumber]);

  return { stats, loading };
}
