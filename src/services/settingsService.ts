import { AppSettings } from '../types';
import { soundService } from './soundService';
import { speechService } from './speechService';
import { wordPoolService } from './wordPoolService';

// v3 adds the teacher's phonics stage. Settings saved under older keys are copied over once
// (and the old key is left as it is), so no one loses their accessibility choices.
const SETTINGS_KEY = 'wordcraft_jr_settings_v3';
const OLDER_SETTINGS_KEYS = ['wordcraft_jr_settings_v2'];

export const DEFAULT_SETTINGS: AppSettings = {
  soundEffects: true,
  voiceSpeech: true,
  speechRate: 0.9,
  soundVolume: 0.8,
  highContrast: false,
  dyslexiaFont: false,
  uppercaseKeyboard: false,
  showOnScreenKeyboard: true,
  reducedMotion: false,
  showArabicTranslation: true,
};

class SettingsService {
  private settings: AppSettings;

  constructor() {
    this.settings = this.loadSettings();
    this.applyToServices();
  }

  public getSettings(): AppSettings {
    return { ...this.settings };
  }

  private loadSettings(): AppSettings {
    if (typeof window === 'undefined') return DEFAULT_SETTINGS;
    try {
      const saved = localStorage.getItem(SETTINGS_KEY) ?? this.migrateOlderSettings();
      if (!saved) return DEFAULT_SETTINGS;
      return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
    } catch {
      return DEFAULT_SETTINGS;
    }
  }

  /** Copy settings saved by an older version to the current key. Returns them, or null. */
  private migrateOlderSettings(): string | null {
    for (const key of OLDER_SETTINGS_KEYS) {
      const old = localStorage.getItem(key);
      if (!old) continue;
      try {
        JSON.parse(old); // only copy valid data
        localStorage.setItem(SETTINGS_KEY, old);
        return old;
      } catch {
        // Unreadable old data: ignore it and use the defaults.
      }
    }
    return null;
  }

  public saveSettings(newSettings: Partial<AppSettings>): AppSettings {
    this.settings = { ...this.settings, ...newSettings };
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings));
      } catch (e) {
        console.error('Failed to save settings', e);
      }
    }
    this.applyToServices();
    return { ...this.settings };
  }

  private applyToServices() {
    soundService.setEnabled(this.settings.soundEffects);
    soundService.setVolume(this.settings.soundVolume);
    speechService.setEnabled(this.settings.voiceSpeech);
    speechService.setRate(this.settings.speechRate);
    wordPoolService.setReachedStage(this.settings.phonicsStage);
  }
}

export const settingsService = new SettingsService();
