import { useState, useEffect } from "react";

export function usePatch() {
  const [patches, setPatches] = useState([]);
  useEffect(() => {
    fetch("https://localhost:7032/api/patches")
      .then((res) => res.json())
      .then(setPatches)
      .catch((err) => {
        console.error(err);
      });
  }, []);
  return patches;
}
