import { useState , useEffect} from "react";

export function usePatches() {

  const [patches, setPatches] = useState([]);
  const [patchNumber, setPatchNumber] = useState("");

  useEffect(() => {
    fetch("https://localhost:7032/api/patches")
      .then((res) => res.json())
      .then((data) => {
        setPatches(data);
        if (data.length > 0) {
          setPatchNumber(data[0].patch_number); // último patch
        }
      })
      .catch((err) => console.error("Erro ao buscar patches:", err));
  }, []);

  return { patches, patchNumber, setPatchNumber };
}
