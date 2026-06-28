import { Link } from "wouter";
import { Menu, Search, User } from "lucide-react";
import { useProfile } from "@/hooks/useProfile";

interface Props {
  onMenuOpen: () => void;
  onLoginOpen: () => void;
}

export function Header({ onMenuOpen, onLoginOpen }: Props) {
  const { profile } = useProfile();

  return (
    <header className="sticky top-0 z-30 w-full bg-white border-b border-gray-200">
      <div className="flex h-16 items-center px-4 md:px-6 w-full max-w-5xl mx-auto">
        <div className="flex items-center gap-2 flex-1">
          <button
            onClick={onMenuOpen}
            className="flex items-center gap-2 text-black hover:text-[#E8001E] transition-colors"
            data-testid="button-menu"
          >
            <Menu className="h-6 w-6" />
            <span className="text-sm font-semibold hidden md:inline-block">MENU</span>
          </button>
        </div>

        <div className="flex-1 flex justify-center">
          <Link href="/" className="flex items-center">
            <span className="text-2xl md:text-3xl font-black text-[#E8001E] tracking-tighter" data-testid="text-logo">
              ESHIBOBO
            </span>
          </Link>
        </div>

        <div className="flex items-center justify-end gap-4 flex-1">
          <button className="text-black hover:text-[#E8001E] transition-colors" data-testid="button-search">
            <Search className="h-5 w-5" />
          </button>
          <button
            onClick={onLoginOpen}
            className="flex items-center gap-1.5 text-black hover:text-[#E8001E] transition-colors"
            data-testid="button-user"
          >
            {profile ? (
              <div className="w-8 h-8 rounded-full bg-[#E8001E] flex items-center justify-center text-white font-black text-sm">
                {profile.name.charAt(0).toUpperCase()}
              </div>
            ) : (
              <User className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
