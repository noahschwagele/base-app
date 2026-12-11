import React, { useEffect, useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import ListRow from './ListRow';
import Switch from './Switch';

const ThemeSelector = () => {
  const { theme, setTheme } = useTheme();
  // Local copy so the switch flips instantly; the (heavier) app-wide re-render runs on the next frame.
  const [isDark, setIsDark] = useState(theme === 'dark');

  useEffect(() => {
    setIsDark(theme === 'dark');
  }, [theme]);

  const onChange = (value: boolean) => {
    setIsDark(value);
    requestAnimationFrame(() => setTheme(value ? 'dark' : 'light'));
  };

  return (
    <ListRow
      icon={isDark ? 'weather-night' : 'white-balance-sunny'}
      tone="primary"
      title="Dark mode"
      subtitle={`Current theme: ${isDark ? 'dark' : 'light'}`}
      right={<Switch value={isDark} onValueChange={onChange} />}
    />
  );
};

export default ThemeSelector;
