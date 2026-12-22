import { useSyncExternalStore } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";

const emptySubscribe = () => () => {};

function ThemeToggle() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const { setTheme, resolvedTheme } = useTheme();

  if (!mounted) return null;

  const isDark = resolvedTheme === "dark";

  function handleClick() {
    setTheme(isDark ? "light" : "dark");
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={handleClick}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
    >
      <Image
        src="/sun.svg"
        alt=""
        aria-hidden="true"
        width={18}
        height={18}
        className="theme-icon theme-icon--sun"
      />
      <Image
        src="/moon.svg"
        alt=""
        aria-hidden="true"
        width={18}
        height={18}
        className="theme-icon theme-icon--moon"
      />
    </button>
  );
}

export default function Layout({ children, className = "" }) {
  return (
    <main className={`layout-main ${className}`.trim()}>
      {children}
      <ThemeToggle />
    </main>
  );
}
