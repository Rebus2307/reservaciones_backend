import { useEffect } from "react";

export default function Modal({ open, onClose, title, children, width = "max-w-md" }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-ink/40 backdrop-blur-sm animate-[fade_.2s_ease]"
        onClick={onClose}
      />
      <div className={`relative w-full ${width} bg-linen rounded-2xl shadow-lift border border-ink/8 animate-[pop_.22s_ease]`}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-ink/8">
          <h3 className="font-display text-xl text-pine">{title}</h3>
          <button onClick={onClose} className="text-ink/40 hover:text-ink text-xl leading-none w-8 h-8 rounded-full hover:bg-ink/5" aria-label="Cerrar">×</button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
      <style>{`@keyframes fade{from{opacity:0}to{opacity:1}}@keyframes pop{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}
