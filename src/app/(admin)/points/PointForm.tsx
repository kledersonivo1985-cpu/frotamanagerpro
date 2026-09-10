"use client";

import { useState } from "react";
import { createPatrolPointAction } from "../actions";

export default function PointForm({ units }: { units: { id: string; name: string }[] }) {
  const [lat, setLat] = useState<string>("");
  const [lng, setLng] = useState<string>("");
  const [locError, setLocError] = useState("");
  const [locating, setLocating] = useState(false);

  function captureLocation() {
    setLocError("");
    if (!navigator.geolocation) {
      setLocError("Geolocalização não suportada neste navegador.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLat(pos.coords.latitude.toFixed(7));
        setLng(pos.coords.longitude.toFixed(7));
        setLocating(false);
      },
      (err) => {
        setLocError("Não foi possível obter localização: " + err.message);
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  return (
    <form action={createPatrolPointAction} className="bg-white rounded-xl shadow p-5 mb-6 space-y-3">
      <div className="grid md:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium mb-1">Unidade</label>
          <select name="unitId" required className="w-full border rounded-lg px-3 py-2">
            {units.map((u) => (
              <option key={u.id} value={u.id}>{u.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Nome do ponto</label>
          <input name="name" required className="w-full border rounded-lg px-3 py-2" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Descrição</label>
        <input name="description" className="w-full border rounded-lg px-3 py-2" />
      </div>
      <div className="grid md:grid-cols-3 gap-3 items-end">
        <div>
          <label className="block text-sm font-medium mb-1">Latitude</label>
          <input name="latitude" required value={lat} onChange={(e) => setLat(e.target.value)} className="w-full border rounded-lg px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Longitude</label>
          <input name="longitude" required value={lng} onChange={(e) => setLng(e.target.value)} className="w-full border rounded-lg px-3 py-2" />
        </div>
        <button
          type="button"
          onClick={captureLocation}
          disabled={locating}
          className="border border-brand-600 text-brand-700 hover:bg-brand-50 px-3 py-2 rounded-lg text-sm font-medium"
        >
          {locating ? "Obtendo..." : "Capturar minha localização atual"}
        </button>
      </div>
      {locError && <p className="text-sm text-red-600">{locError}</p>}
      <div className="grid md:grid-cols-2 gap-3 items-center">
        <div>
          <label className="block text-sm font-medium mb-1">Raio permitido (metros)</label>
          <input name="radiusMeters" type="number" defaultValue={50} min={5} className="w-full border rounded-lg px-3 py-2" />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="requirePhoto" /> Exigir foto na ronda (não implementado no MVP)
        </label>
      </div>
      <button className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg font-medium">
        Cadastrar ponto e gerar QR Code
      </button>
    </form>
  );
}
