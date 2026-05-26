import React, { useState } from "react";
import { Globe, Shield, User, ArrowRight, Lock, X } from "lucide-react";
import { UserAccount } from "../types";

interface PortalSelectionProps {
  onLogin: (role: "admin" | "student", userId: string, name: string) => void;
  accounts: UserAccount[];
}

export default function PortalSelection({ onLogin, accounts }: PortalSelectionProps) {
  const [activePortal, setActivePortal] = useState<"admin" | "student" | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handlePortalClick = (type: "admin" | "student") => {
    setActivePortal(type);
    setErrorMsg("");
    // Find the first matching user of this type for easy demo filling
    const defaultAccount = accounts.find(acc => acc.role === type);
    setUsername(defaultAccount ? defaultAccount.username : "");
    setPassword(defaultAccount ? (defaultAccount.password || "password") : "password");
  };

  const handleClose = () => {
    setActivePortal(null);
    setErrorMsg("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setErrorMsg("ID dan Password wajib diisi");
      return;
    }

    const matchedAccount = accounts.find(
      (acc) => acc.username.trim() === username.trim() && acc.role === activePortal
    );

    if (!matchedAccount) {
      setErrorMsg(`Akun dengan ID "${username.trim()}" tidak terdaftar sebagai ${activePortal === "admin" ? "Admin/Guru" : "Siswa"}.`);
      return;
    }

    if (matchedAccount.password && matchedAccount.password !== password) {
      setErrorMsg("Password sinkronisasi salah. Harap hubungi Admin.");
      return;
    }

    onLogin(matchedAccount.role, matchedAccount.username, matchedAccount.name);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative bg-background overflow-hidden px-4 select-none">
      {/* Decorative Background Mesh */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/25 blur-[120px] animate-blob"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/25 blur-[120px] animate-blob" style={{ animationDelay: "3s" }}></div>
        <div className="absolute top-[30%] right-[20%] w-[30%] h-[30%] rounded-full bg-pink-600/15 blur-[100px] animate-blob" style={{ animationDelay: "6s" }}></div>
      </div>

      <main className="w-full max-w-4xl z-10 animate-fade-in-up">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="font-sans text-5xl md:text-6xl font-bold text-primary tracking-tighter mb-4 flex items-center justify-center gap-3">
            <Globe className="w-12 h-12 text-primary-container animate-pulse-slow animate-pulse" />
            <span>AuraExam</span>
          </h1>
          <p className="text-lg md:text-xl text-on-surface-variant font-medium tracking-wide">
            Sistem Ujian Berbasis Komputer Presisi Tinggi
          </p>
        </header>

        {/* Portal Cards container */}
        <div 
          className={`grid grid-cols-1 md:grid-cols-2 gap-6 transition-all duration-500 ${
            activePortal ? "opacity-30 pointer-events-none scale-95" : "opacity-100"
          }`}
          id="portal-selection"
        >
          {/* Admin card */}
          <button
            onClick={() => handlePortalClick("admin")}
            className="glass-panel rounded-2xl p-8 hover:-translate-y-2 text-left transition-all duration-300 neon-glow-secondary group relative overflow-hidden h-[320px] flex flex-col justify-between cursor-pointer"
          >
            <div className="absolute -top-4 -right-4 p-4 opacity-5 group-hover:opacity-15 transition-opacity">
              <Shield className="w-48 h-48 text-secondary" />
            </div>

            <div className="relative z-10 w-full">
              <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mb-6 group-hover:bg-secondary/20 transition-colors">
                <Shield className="w-8 h-8 text-secondary" />
              </div>
              <h2 className="text-3xl font-bold text-on-surface mb-3 tracking-tight">Portal Guru / Admin</h2>
              <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
                Kelola ujian, pantau sesi aktif, dan analisis hasil ujian secara real-time.
              </p>
            </div>

            <div className="relative z-10 flex items-center gap-2 text-secondary font-semibold text-sm uppercase tracking-wider">
              <span>Masuk sebagai Admin</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </div>
          </button>

          {/* Student card */}
          <button
            onClick={() => handlePortalClick("student")}
            className="glass-panel rounded-2xl p-8 hover:-translate-y-2 text-left transition-all duration-300 neon-glow-primary group relative overflow-hidden h-[320px] flex flex-col justify-between cursor-pointer"
          >
            <div className="absolute -top-4 -right-4 p-4 opacity-5 group-hover:opacity-15 transition-opacity">
              <User className="w-48 h-48 text-primary-container" />
            </div>

            <div className="relative z-10 w-full">
              <div className="w-16 h-16 rounded-full bg-primary-container/10 flex items-center justify-center mb-6 group-hover:bg-primary-container/20 transition-colors">
                <User className="w-8 h-8 text-primary-container" />
              </div>
              <h2 className="text-3xl font-bold text-on-surface mb-3 tracking-tight">Portal Siswa</h2>
              <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
                Akses ruang ujian, lihat jadwal, dan kerjakan evaluasi dengan fokus maksimal.
              </p>
            </div>

            <div className="relative z-10 flex items-center gap-2 text-primary-container font-semibold text-sm uppercase tracking-wider">
              <span>Masuk sebagai Siswa</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </div>
          </button>
        </div>

        {/* Login form */}
        {activePortal && (
          <div className="relative z-20 mt-8 max-w-md mx-auto animate-fade-in-up duration-300">
            <div className="glass-panel rounded-2xl p-8 relative shadow-2xl border-white/10">
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface p-1 rounded-full hover:bg-white/5 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-6">
                {activePortal === "admin" ? (
                  <>
                    <Shield className="w-8 h-8 text-secondary" />
                    <h3 className="text-2xl font-bold text-secondary">Masuk Admin / Guru</h3>
                  </>
                ) : (
                  <>
                    <User className="w-8 h-8 text-primary-container" />
                    <h3 className="text-2xl font-bold text-primary-container">Masuk Portal Siswa</h3>
                  </>
                )}
              </div>

              {errorMsg && (
                <div className="mb-4 p-3 rounded bg-error-container/20 border border-error/30 text-error text-sm">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-2">
                    {activePortal === "admin" ? "NIP / ID PEGAWAI" : "NISN / USERNAME"}
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-on-surface-variant" />
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full bg-surface-container/50 border border-outline-variant rounded-xl py-3 pl-11 pr-4 text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors"
                      placeholder={activePortal === "admin" ? "Contoh: 10199" : "Contoh: 992837"}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-2">
                    PASSWORD SINKRONISASI
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-on-surface-variant" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-surface-container/50 border border-outline-variant rounded-xl py-3 pl-11 pr-4 text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className={`w-full py-3.5 mt-2 rounded-xl font-bold transition-all duration-300 cursor-pointer ${
                    activePortal === "admin"
                      ? "bg-secondary/15 text-secondary border border-secondary/30 hover:bg-secondary hover:text-on-secondary hover:shadow-[0_0_15px_rgba(235,178,255,0.3)] shadow-lg"
                      : "bg-primary-container text-on-primary-container hover:brightness-110 hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] shadow-lg"
                  }`}
                >
                  Mulai Sesi
                </button>
              </form>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 w-full p-6 flex flex-row items-center justify-between text-on-surface-variant opacity-60 text-xs md:text-sm">
        <div className="font-mono uppercase tracking-widest">v2.4.1 (Build 8902)</div>
        <div className="flex items-center gap-2 font-medium">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary-container opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-tertiary-container"></span>
          </span>
          Sistem Operasional Aktif
        </div>
      </footer>
    </div>
  );
}
