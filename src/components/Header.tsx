import React from "react";

interface NavItem {
  label: string;
  href: string;
}

interface HeaderProps {
  onSignupClick?: () => void;
  onLogoClick?: () => void;
  buttonLabel?: string;
  navItems?: NavItem[];
}

const defaultNavItems: NavItem[] = [
  { label: "Overview", href: "#" },
  { label: "Features", href: "#features" },
  { label: "Technology", href: "#technology" },
  { label: "Community", href: "#community" },
];

const Header: React.FC<HeaderProps> = ({
  onSignupClick,
  onLogoClick,
  buttonLabel = "Sign Up",
  navItems = defaultNavItems,
}) => {
  return (
    <header className="relative z-20 px-4 pt-6 sm:px-8">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6">
        <button
          type="button"
          onClick={onLogoClick}
          className="flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-sm font-bold text-white">
            F
          </span>
          <span className="text-base font-bold tracking-tight text-white">
            FitMe
          </span>
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              className={
                index === 0
                  ? "relative pb-1 text-sm font-medium text-white after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:bg-white"
                  : "text-sm font-medium text-white/50 transition-colors duration-200 hover:text-white"
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center">
          {onSignupClick && (
            <button
              type="button"
              onClick={onSignupClick}
              className="rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-white/10 sm:text-sm"
            >
              {buttonLabel}
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
