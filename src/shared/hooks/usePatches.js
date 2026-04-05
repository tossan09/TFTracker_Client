import { useState, useEffect } from "react";

export function usePatches() {
  const [patches, setPatches] = useState([]);
  const [patchNumber, setPatchNumber] = useState("");

  useEffect(() => {
    fetch("http://tftracker.com.br:7032/api/patches")
      .then((res) => res.json())
      .then((data) => {
        setPatches(data);
        if (data.length > 0) {
          setPatchNumber(data[0].patch_number);
        }
      })
      .catch((err) => console.error("Erro ao buscar patches:", err));
  }, []);

  const addPatch = async (newPatch) => {
    try {
      const token = sessionStorage.getItem("token");
      const response = await fetch("http://tftracker.com.br:7032/api/patches", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newPatch),
      });

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          return { success: false, message: "Permissão insuficiente" };
        }
        return { success: false, message: "Erro ao adicionar patch" };
      }

      const created = await response.json();
      setPatches((prev) => [...prev, created]);
      return { success: true, message: "Patch adicionado!" };
    } catch (err) {
      console.error(err);
      return { success: false, message: err.message };
    }
  };

  return { patches, patchNumber, setPatchNumber, addPatch };
}
