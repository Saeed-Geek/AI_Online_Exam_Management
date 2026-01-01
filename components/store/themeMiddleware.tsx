import { Middleware } from '@reduxjs/toolkit';
import { themeAction } from './';

export const themeMiddleware: Middleware =
  store => next => action => {
    const result = next(action);

    if (
      themeAction.toggleTheme.match(action) ||
      themeAction.setTheme.match(action)
    ) {
      const theme = store.getState().theme.mode;

      // persist
      localStorage.setItem('theme', theme);

      // apply to DOM
      document.documentElement.classList.remove('light', 'dark');
      document.documentElement.classList.add(theme);
    }

    return result;
  };
