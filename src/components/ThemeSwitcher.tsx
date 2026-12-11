import { useEffect, useState } from 'react';
import { palettes } from '../theme/palettes';

/*
 * Palette switcher — four glass dots in the navbar's right corner.
 * Selecting a dot sets <html data-theme>, which re-tunes the CSS custom properties
 * behind every colour utility, and remembers the choice in localStorage
 * (index.html applies it again before first paint on the next visit).
 */
export const ThemeSwitcher = () => {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'porcelain');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('kc-palette', theme);
    } catch {
      /* private mode — palette just won't persist */
    }
  }, [theme]);

  return (
    <div
      role="group"
      aria-label="Colour palette"
      className="flex h-11 items-center gap-1 rounded-full px-1.5 backdrop-blur-md md:h-12 sm:gap-1.5 sm:border sm:border-current/25 sm:bg-current/5 sm:px-2"
    >
      {palettes.map((p) => {
        const active = theme === p.id;
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => setTheme(p.id)}
            title={`${p.name} palette`}
            aria-label={`${p.name} palette`}
            aria-pressed={active}
            className={`h-4 w-4 shrink-0 rounded-full transition-[transform,opacity,box-shadow] duration-300 sm:h-5 sm:w-5 ${
              active ? 'scale-110 shadow-[0_0_0_2px_currentColor] sm:scale-125' : 'opacity-60 hover:scale-110 hover:opacity-100'
            }`}
            style={{ background: `linear-gradient(135deg, ${p.dotFrom} 0%, ${p.dotTo} 100%)` }}
          />
        );
      })}
    </div>
  );
};
