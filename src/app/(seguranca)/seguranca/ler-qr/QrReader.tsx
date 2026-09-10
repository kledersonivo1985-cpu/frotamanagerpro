"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type ResultState = {
  status: string;
  message: string;
  missingMeters?: number;
} | null;

const READER_ID = "qr-reader-region";

export default function QrReader() {
  const scannerRef = useRef<any>(null);
  const [scanning, setScanning] = useState(false);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<ResultState>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      scannerRef.current?.stop?.().catch(() => {});
    };
  }, []);

  async function startScanning() {
    setError("");
    setResult(null);
    setScanning(true);
    const { Html5Qrcode } = await import("html5-qrcode");
    const scanner = new Html5Qrcode(READER_ID);
    scannerRef.current = scanner;
    try {
      await scanner.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: 240 },
        async (decodedText: string) => {
          await scanner.stop().catch(() => {});
          setScanning(false);
          await handleDecoded(decodedText);
        },
        () => {
          /* ignora frames sem QR */
        }
      );
    } catch (err: any) {
      setError("Não foi possível acessar a câmera: " + err.message);
      setScanning(false);
    }
  }

  async function stopScanning() {
    await scannerRef.current?.stop?.().catch(() => {});
    setScanning(false);
  }

  async function handleDecoded(token: string) {
    setBusy(true);
    setError("");
    if (!navigator.geolocation) {
      setError("Geolocalização não suportada neste dispositivo.");
      setBusy(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await fetch("/api/patrol/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              token,
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
              accuracy: pos.coords.accuracy,
            }),
          });
          const data = await res.json();
          if (!res.ok) {
            setError(data.error ?? "Erro ao validar ronda.");
          } else {
            setResult(data);
          }
        } catch {
          setError("Erro de conexão ao enviar ronda.");
        } finally {
          setBusy(false);
        }
      },
      (err) => {
        setError("Não foi possível obter sua localização: " + err.message);
        setBusy(false);
      },
      { enableHighAccuracy: true, timeout: 15000 }
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-8 gap-4">
      <Link href="/seguranca" className="self-start text-sm text-brand-700">&larr; Voltar</Link>
      <h1 className="text-xl font-bold">LER QR CODE</h1>

      {!scanning && !busy && !result && (
        <button onClick={startScanning} className="bg-brand-600 text-white font-bold py-4 px-8 rounded-2xl shadow">
          Abrir câmera
        </button>
      )}

      <div id={READER_ID} className="w-full max-w-sm" />

      {scanning && (
        <button onClick={stopScanning} className="text-sm border rounded-lg px-4 py-2">Cancelar</button>
      )}

      {busy && <p className="text-slate-500 text-sm">Obtendo localização e validando...</p>}

      {error && <p className="text-red-600 text-sm text-center max-w-sm">{error}</p>}

      {result && (
        <div
          className={`w-full max-w-sm rounded-2xl p-6 text-center shadow ${
            result.status === "VALIDATED" ? "bg-green-50 text-green-800" : "bg-orange-50 text-orange-800"
          }`}
        >
          <p className="text-lg font-bold mb-1">
            {result.status === "VALIDATED" ? "LOCALIZAÇÃO VALIDADA" : "NÃO VALIDADO"}
          </p>
          <p className="text-sm">{result.message}</p>
        </div>
      )}

      {(result || error) && (
        <button
          onClick={() => {
            setResult(null);
            setError("");
          }}
          className="text-sm border rounded-lg px-4 py-2"
        >
          Ler novo QR Code
        </button>
      )}
    </div>
  );
}
