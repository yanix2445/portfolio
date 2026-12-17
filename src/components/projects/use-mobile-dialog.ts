import { useEffect, useState } from "react";

// Les panneaux sont rendus dans un portail, hors du catalogue masqué sur ordinateur.
export function useMobileDialog() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia("(min-width: 48rem)");
    const dismiss = () => setOpen(false);
    wide.addEventListener("change", dismiss);
    return () => wide.removeEventListener("change", dismiss);
  }, [open]);

  return [open, setOpen] as const;
}
