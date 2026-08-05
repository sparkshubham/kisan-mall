import { useCallback, useState } from 'react';
import type { TagSettings } from '../types/Product';
import { DEFAULT_TAG_SETTINGS } from '../types/Product';
import {
  clearTagSettings,
  loadTagSettings,
  saveTagSettings,
} from '../utils/settingsStorage';

export function useTagSettings() {
  const [settings, setSettings] = useState<TagSettings>(() => loadTagSettings());
  const [notice, setNotice] = useState<string | null>(null);

  const showNotice = useCallback((message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(null), 3500);
  }, []);

  const saveConfiguration = useCallback(() => {
    saveTagSettings(settings);
    showNotice('Configuration saved! It will load automatically next time.');
  }, [settings, showNotice]);

  const resetConfiguration = useCallback(() => {
    clearTagSettings();
    setSettings({ ...DEFAULT_TAG_SETTINGS });
    showNotice('Configuration reset to defaults.');
  }, [showNotice]);

  return {
    settings,
    setSettings,
    saveConfiguration,
    resetConfiguration,
    notice,
  };
}
