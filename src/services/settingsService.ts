import { AppSettings } from '../types';
import { soundService } from './soundService';
import { speechService } from './speechService';

const SETTINGS_KEY = 'wordcraft_jr_settings_v2';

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
      const saved = localStorage.getItem(SETTINGS_KEY);
      if (!saved) return DEFAULT_SETTINGS;
      return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
    } catch {
      return DEFAULT_SETTINGS;
    }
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
  }
}

export const settingsService = new SettingsService();
