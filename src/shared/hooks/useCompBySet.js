import { useState, useEffect } from "react";

export function useCompBySet(selectedSetNumber) {
  const [comps, setComps] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (selectedSetNumber) {
      fetch(`https://localhost:7032/comps/set/${selectedSetNumber}`)
        .then((res) => res.json())
        .then((data) => setComps(data))
        .catch((err) => console.error("erro ao encontrar sets:", err));
    }
  }, [selectedSetNumber]);

  // remover comp
  const deleteComp = async (id) => {
    try {
      const res = await fetch(`https://localhost:7032/comps/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setComps((prev) => prev.filter((c) => c.id !== id));
        return true;
      }
      return false;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  const addComp = async (formData) => {
    if (!formData.setNumber || !formData.name) {
      setErrorMessage("Campos obrigatórios não preenchidos");
      return false;
    }
    setErrorMessage("");

    try {
      const res = await fetch("https://localhost:7032/comps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Erro ao adicionar composição");
      }

      await res.json();
      const updateRes = await fetch(
        `https://localhost:7032/comps/set/${selectedSetNumber}`,
      );

      if (!updateRes.ok) {
        throw new Error("Erro ao atualizar comps");
      }

      const updateData = await updateRes.json();
      setComps(updateData);

      return true;
    } catch (err) {
      console.error(err);
      setErrorMessage("Erro ao adicionar composição");
      return false;
    }
  };

  return { comps, deleteComp, addComp, errorMessage };
}
