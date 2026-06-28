import { useState } from "react";
import { X, User } from "lucide-react";
import { useProfile } from "@/hooks/useProfile";

interface Props {
  open: boolean;
  onClose: () => void;
}

type Mode = "login" | "signup";

export function LoginModal({ open, onClose }: Props) {
  const { login, signup } = useProfile();
  const [mode, setMode] = useState<Mode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.trim()) { setError("Please enter an email."); return; }
    if (mode === "signup" && !name.trim()) { setError("Please enter your name."); return; }

    if (mode === "signup") {
      signup(name.trim(), email.trim());
    } else {
      const ok = login(email.trim());
      if (!ok) { setError("No profile found with that email. Create one first."); return; }
    }
    onClose();
    setName(""); setEmail(""); setError("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative bg-white w-full max-w-sm rounded-sm shadow-2xl overflow-hidden">
        <div className="bg-[#E8001E] px-6 py-5 flex items-center justify-between">
          <div>
            <h2 className="text-white font-black text-xl tracking-tight">
              {mode === "login" ? "SIGN IN" : "CREATE PROFILE"}
            </h2>
            <p className="text-red-200 text-xs font-bold mt-0.5">
              {mode === "login" ? "Welcome back to Eshibobo" : "Join the Eshibobo community"}
            </p>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors">
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-6 space-y-4">
          {mode === "signup" && (
            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-gray-500 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Sipho Dlamini"
                className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm font-medium focus:outline-none focus:border-[#E8001E] transition-colors"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-gray-500 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm font-medium focus:outline-none focus:border-[#E8001E] transition-colors"
            />
          </div>

          {error && (
            <p className="text-xs text-[#E8001E] font-bold">{error}</p>
          )}

          <button
            type="submit"
            className="w-full bg-[#E8001E] text-white font-black text-sm py-3 rounded-sm hover:bg-red-700 transition-colors tracking-widest uppercase"
          >
            {mode === "login" ? "Sign In" : "Create Profile"}
          </button>

          <div className="text-center pt-2">
            {mode === "login" ? (
              <p className="text-xs text-gray-500">
                No profile yet?{" "}
                <button type="button" onClick={() => { setMode("signup"); setError(""); }} className="text-[#E8001E] font-black hover:underline">
                  Create one
                </button>
              </p>
            ) : (
              <p className="text-xs text-gray-500">
                Already have a profile?{" "}
                <button type="button" onClick={() => { setMode("login"); setError(""); }} className="text-[#E8001E] font-black hover:underline">
                  Sign in
                </button>
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
