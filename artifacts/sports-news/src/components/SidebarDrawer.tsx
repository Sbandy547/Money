import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { X, Flag, Globe, Trophy, PlayCircle, Home, MapPin, User, LogIn, LogOut } from "lucide-react";
import { useProfile } from "@/hooks/useProfile";

const navLinks = [
  { label: "SA News", slug: "sa-news", icon: MapPin },
  { label: "Africa News", slug: "africa-news", icon: Flag },
  { label: "World News", slug: "world-news", icon: Globe },
  { label: "Rugby", slug: "rugby", icon: Trophy },
  { label: "Podcasts & Videos", slug: "podcasts-videos", icon: PlayCircle },
  { label: "The Club House", slug: "the-club-house", icon: Home },
];

interface Props {
  open: boolean;
  onClose: () => void;
  onLoginOpen: () => void;
}

export function SidebarDrawer({ open, onClose, onLoginOpen }: Props) {
  const { profile, logout } = useProfile();
  const [location] = useLocation();

  useEffect(() => {
    onClose();
  }, [location]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-40"
          onClick={onClose}
        />
      )}

      <div
        className={`fixed top-0 left-0 h-full w-72 bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <span className="text-2xl font-black text-[#E8001E] tracking-tighter">ESHIBOBO</span>
          <button onClick={onClose} className="p-1 text-black hover:text-[#E8001E] transition-colors">
            <X className="h-6 w-6" />
          </button>
        </div>

        {profile ? (
          <div className="px-5 py-4 bg-zinc-50 border-b border-gray-100 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#E8001E] flex items-center justify-center text-white font-black text-lg">
              {profile.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-black text-sm text-black truncate">{profile.name}</p>
              <p className="text-xs text-gray-500 truncate">{profile.email}</p>
            </div>
          </div>
        ) : (
          <div className="px-5 py-4 border-b border-gray-100">
            <button
              onClick={() => { onClose(); onLoginOpen(); }}
              className="w-full flex items-center gap-2 bg-[#E8001E] text-white font-black text-sm px-4 py-3 rounded-sm hover:bg-red-700 transition-colors"
            >
              <LogIn className="h-4 w-4" />
              SIGN IN / CREATE PROFILE
            </button>
          </div>
        )}

        <nav className="flex-1 overflow-y-auto py-2">
          <p className="px-5 pt-3 pb-2 text-[10px] font-black tracking-widest text-gray-400 uppercase">Sections</p>
          {navLinks.map(({ label, slug, icon: Icon }) => (
            <Link
              key={slug}
              href={`/category/${slug}`}
              className="flex items-center gap-4 px-5 py-3.5 text-black hover:bg-zinc-50 hover:text-[#E8001E] transition-colors group"
            >
              <div className="w-8 h-8 rounded-full bg-zinc-100 group-hover:bg-[#E8001E]/10 flex items-center justify-center transition-colors">
                <Icon className="h-4 w-4" />
              </div>
              <span className="font-bold text-sm uppercase tracking-wide">{label}</span>
            </Link>
          ))}
        </nav>

        {profile && (
          <div className="px-5 py-4 border-t border-gray-100">
            <button
              onClick={() => { logout(); onClose(); }}
              className="flex items-center gap-2 text-sm font-black text-gray-500 hover:text-[#E8001E] transition-colors"
            >
              <LogOut className="h-4 w-4" />
              SIGN OUT
            </button>
          </div>
        )}

        <div className="px-5 py-3 border-t border-gray-100">
          <p className="text-[10px] text-gray-400 font-bold">
            ESHIBOBO &copy; {new Date().getFullYear()} — South African Sports News
          </p>
        </div>
      </div>
    </>
  );
}
