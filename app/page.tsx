"use client";

import { useState } from "react";
import { Search, Info, PenTool, Image as ImageIcon, Database } from "lucide-react";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim() === "") {
      setResult(null);
      setError("");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(`https://28b6-109-81-27-136.ngrok-free.app/hledat/${searchQuery}`);

      if (response.status === 404) {
        throw new Error("Díl s tímto číslem nebyl nalezen.");
      }

      if (!response.ok) {
        throw new Error("Při komunikaci se serverem došlo k chybě.");
      }

      const data = await response.json();

      if (!data || typeof data !== "object") {
        throw new Error("Neočekávaný formát dat ze serveru.");
      }

      setResult(data);
    } catch (err: any) {
      if (err.message === "Failed to fetch") {
        setError("Nepodařilo se připojit k serveru. Zkontrolujte připojení.");
      } else {
        setError(err.message || "Při vyhledávání došlo k chybě.");
      }
    } finally {
      setLoading(false);
    }
  };

  const getExtraFields = (res: any) => {
    if (!res) return [];
    const mainKeys = ["nazev", "name", "popis", "tool", "nastroj", "nástroj", "imageUrl", "fotka", "cislo", "id"];
    return Object.entries(res).filter(([key]) => !mainKeys.includes(key.toLowerCase()));
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col text-slate-800 selection:bg-[#E3000F] selection:text-white">
      {/* Jemná moderní hlavička */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center text-[#E3000F] font-bold text-3xl tracking-tight">
              C
              <div className="relative flex flex-col items-center mx-0.5 mt-0.5">
                <div className="w-2.5 h-2.5 bg-slate-900 mb-0.5 rounded-sm"></div>
                I
              </div>
              S
            </div>
            <div className="h-6 w-px bg-slate-300 mx-1"></div>
            <span className="text-sm font-medium text-slate-500 tracking-wider">
              Databáze
            </span>
          </div>
        </div>
      </header>

      {/* Hlavní obsah */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-6 py-12 md:py-20 flex flex-col items-center justify-start">
        <div className="w-full max-w-2xl space-y-10">

          <div className="text-center space-y-3">
            <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 tracking-tight">
              Vyhledávání v databázi
            </h1>
            <p className="text-lg text-slate-500 font-light">
              Zadejte položku ze systému pro zobrazení detailů a nástrojů.
            </p>
          </div>

          <form onSubmit={handleSearch} className="relative group shadow-lg shadow-slate-200/50 rounded-full">
            <div className="absolute inset-y-0 left-0 flex items-center pl-5 pointer-events-none text-slate-400 group-focus-within:text-[#E3000F] transition-colors">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Zadejte číslo materiálu..."
              disabled={loading}
              className="block w-full pl-14 pr-36 py-4 text-lg text-slate-800 bg-white border border-slate-200 rounded-full focus:ring-2 focus:ring-[#E3000F]/20 focus:border-[#E3000F] transition-all outline-none placeholder:text-slate-400 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-2 top-2 bottom-2 px-6 bg-[#E3000F] hover:bg-red-700 text-white font-medium transition-colors rounded-full shadow-sm shadow-[#E3000F]/30 disabled:bg-slate-300 disabled:shadow-none"
            >
              Vyhledat
            </button>
          </form>

          {/* Načítání */}
          {loading && (
            <div className="mt-8 text-center text-sm font-medium text-slate-500 animate-pulse">
              Vyhledávám informace...
            </div>
          )}

          {/* Chyba */}
          {error && (
            <div className="mt-8 bg-red-50 text-red-600 px-6 py-4 rounded-xl text-center font-medium border border-red-100 flex items-center justify-center gap-2 animate-[fadeIn_0.3s_ease-out_forwards]">
              <Info className="w-5 h-5" />
              {error}
            </div>
          )}

          {/* Sekce s výsledky - moderní, odlehčený styl */}
          {result && !error && !loading && (
            <div className="mt-8 opacity-0 animate-[fadeIn_0.4s_ease-out_forwards]">
              <div className="bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-200/40 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                  <span className="text-sm font-medium text-slate-500">
                    Detail položky
                  </span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-sm font-mono font-semibold border border-slate-200">
                    #{result.cislo || searchQuery}
                  </span>
                </div>

                <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                  <div className="space-y-8 flex flex-col justify-center">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#E3000F] uppercase tracking-wider">
                        <Info className="w-4 h-4" />
                        Jméno záznamu / Popis
                      </div>
                      <p className="text-xl font-medium text-slate-900 leading-tight">
                        {result.nazev || result.name || result.popis || "Specifikace chybí"}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#E3000F] uppercase tracking-wider">
                        <PenTool className="w-4 h-4" />
                        Nástroj / Parametr
                      </div>
                      <div className="inline-flex">
                        <p className="text-base font-normal text-slate-700 bg-slate-50 border border-slate-100 px-4 py-2 rounded-xl">
                          {result.nastroj || result.nástroj || result.tool || "Informace neuvedena"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="relative aspect-square md:aspect-[4/3] bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center overflow-hidden">
                    {result.imageUrl || result.fotka ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={result.imageUrl || result.fotka}
                        alt="Fotografie"
                        className="w-full h-full object-cover transition-transform hover:scale-105 duration-500"
                      />
                    ) : (
                      <div className="flex flex-col items-center text-slate-400 text-center p-6">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-100 mb-3">
                          <ImageIcon className="w-8 h-8 text-slate-300" />
                        </div>
                        <span className="text-sm font-medium">Obrázek není k dispozici</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Ostatní data */}
                {getExtraFields(result).length > 0 && (
                  <div className="px-6 py-6 border-t border-slate-100 bg-slate-50 z-0">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
                      <Database className="w-4 h-4" />
                      Doplňující údaje
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      {getExtraFields(result).map(([k, v]: [string, any]) => (
                        <div key={k} className="bg-white border border-slate-100 px-3 py-2 rounded-lg shadow-sm">
                          <span className="text-[11px] font-semibold text-slate-400 block mb-0.5 uppercase">{k}</span>
                          <span className="text-sm font-medium text-slate-800">
                            {typeof v === 'boolean' ? (v ? 'Ano' : 'Ne') : (v || '-')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Vložený Tailwind plugin pro klíčové animace (pokud Tailwind nezná fadeIn) */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
}
