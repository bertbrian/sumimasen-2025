"use client";
import { useEffect, useState } from "react";

export default function LoginModal() {
  const [isOpen, setIsOpen] = useState(true);

  //   useEffect(() => {
  //     const hasSeenModal = localStorage.getItem("has_seen_login_modal");
  //     if (!hasSeenModal) {
  //       setIsOpen(true);
  //     }
  //   }, []);

  const closeModal = () => {
    localStorage.setItem("has_seen_login_modal", "true");
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      <div className="rounded-lg bg-white p-6 shadow-xl">
        <h2 className="z-50 text-slate-600">Our New Instagram asdsadasdasd</h2>
        <button
          onClick={closeModal}
          className="mt-4 rounded bg-blue-500 px-4 py-2 text-white"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
