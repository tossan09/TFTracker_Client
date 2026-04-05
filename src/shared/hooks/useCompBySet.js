import { useState, useEffect } from "react";

export function useCompBySet(selectedSetNumber) {
  const [comps, setComps] = useState([]);

  useEffect(() => {
    if (selectedSetNumber) {
      fetch(`http://tftracker.com.br:7032/comps/set/${selectedSetNumber}`)
        .then((res) => res.json())
        .then((data) => setComps(data))
        .catch((err) => console.error("erro ao encontrar sets:", err));
    }
  }, [selectedSetNumber]);

  // remover comp
  const deleteComp = async (id) => {
    try {
      const token = sessionStorage.getItem("token");
      const res = await fetch(`http://tftracker.com.br:7032/comps/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          return { success: false, message: "Permissão insuficiente" };
        }
        return { success: false, message: "Erro ao excluir composição" };
      }
      setComps((prev) => prev.filter((c) => c.id !== id));
      return { success: true, message: "Comp excluída com sucesso!" };
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  const addComp = async (formData) => {
    if (!formData.setNumber || !formData.name) {
      return { success: false, message: "Campos obrigatórios não preenchidos" };
    }

    try {
      const token = sessionStorage.getItem("token");
      const res = await fetch("http://tftracker.com.br:7032/comps", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          return { success: false, message: "Permissão insuficiente" };
        }
        return { success: false, message: "Erro ao adicionar partida" };
      }
      await res.json();
      const updateRes = await fetch(
        `http://tftracker.com.br:7032/comps/set/${selectedSetNumber}`,
      );

      if (!updateRes.ok) {
        return { success: false, message: "Erro ao atualizar Comps" };
      }
      const updateData = await updateRes.json();
      setComps(updateData);
      return { success: true, message: "Composição adicionada!" };
    } catch (err) {
      console.error(err);
      return { success: false, message: err.message };
    }
  };

  return { comps, deleteComp, addComp };
}
