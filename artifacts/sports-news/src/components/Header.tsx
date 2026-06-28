import React from "react";
import { Link } from "wouter";
import { Menu, Search, User } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
      <div className="flex h-16 items-center px-4 md:px-6 w-full max-w-5xl mx-auto">
        <div className="flex items-center gap-2 flex-1">
          <button className="flex items-center gap-2 text-black hover:text-primary transition-colors" data-testid="button-menu">
            <Menu className="h-6 w-6" />
            <span className="text-sm font-semibold hidden md:inline-block">MENU</span>
          </button>
        </div>
        
        <div className="flex-1 flex justify-center">
          <Link href="/" className="flex items-center">
            <span className="text-2xl md:text-3xl font-black text-[#E8001E] tracking-tighter" data-testid="text-logo">ESHIBOBO</span>
          </Link>
        </div>
        
        <div className="flex items-center justify-end gap-4 flex-1">
          <button className="text-black hover:text-primary transition-colors" data-testid="button-search">
            <Search className="h-5 w-5" />
          </button>
          <button className="text-black hover:text-primary transition-colors" data-testid="button-user">
            <User className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
