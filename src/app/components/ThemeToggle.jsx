'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isDark = theme === 'dark';

  return (
    <div
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={`button-toggle ${!isDark ? 'bg-gray-800' : 'bg-white'}`}
    >
      {!isDark ? (
        <div className="off"></div>
      ) : (
        <div className="on"></div>
      )}
    </div>
  );
}