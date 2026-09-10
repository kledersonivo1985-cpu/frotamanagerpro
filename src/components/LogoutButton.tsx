"use client";

import { signOut } from "next-auth/react";

export default function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/login" })}
      className="w-full text-sm bg-slate-700 hover:bg-slate-600 text-white py-2 rounded-lg transition"
    >
      Sair
    </button>
  );
}
