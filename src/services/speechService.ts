class SpeechService {
  private enabled: boolean = true;
  private rate: number = 0.9; // Friendly, slightly deliberate speed for young learners
  private selectedVoice: SpeechSynthesisVoice | null = null;
  private initialized: boolean = false;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.initVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = () => this.initVoices();
      }
    }
  }

  private initVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return;

    // Prefer high-quality English child-friendly/natural voices
    const englishVoices = voices.filter(v => v.lang.startsWith('en'));
    const preferred = englishVoices.find(v => 
      v.name.includes('Natural') || 
      v.name.includes('Samantha') || 
      v.name.includes('Google US English') ||
      v.name.includes('Victoria') ||
      v.name.includes('Karen') ||
      v.name.includes('Daniel')
    ) || englishVoices[0] || voices[0];

    this.selectedVoice = preferred;
    this.initialized = true;
  }

  public setEnabled(val: boolean) {
    this.enabled = val;
    if (!val && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  public setRate(val: number) {
    this.rate = Math.max(0.6, Math.min(1.4, val));
  }

  public stop() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  public speakWord(word: string, slow: boolean = false): Promise<void> {
    return new Promise((resolve) => {
      if (!this.enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
        resolve();
        return;
      }

      window.speechSynthesis.cancel();

      const cleanWord = word.trim();
      const utterance = new SpeechSynthesisUtterance(cleanWord);
      utterance.lang = 'en-US';
      utterance.rate = slow ? 0.65 : this.rate;
      utterance.pitch = 1.05; // Slightly warm friendly pitch

      if (this.selectedVoice) {
        utterance.voice = this.selectedVoice;
      }

      utterance.onend = () => resolve();
      utterance.onerror = () => resolve();

      window.speechSynthesis.speak(utterance);
    });
  }

  public spellLetters(word: string): Promise<void> {
    return new Promise((resolve) => {
      if (!this.enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
        resolve();
        return;
      }

      window.speechSynthesis.cancel();

      const letters = word.toUpperCase().split('').join('. ');
      const textToSpeak = `${letters}. ${word}!`;
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = 'en-US';
      utterance.rate = 0.75;
      utterance.pitch = 1.1;

      if (this.selectedVoice) {
        utterance.voice = this.selectedVoice;
      }

      utterance.onend = () => resolve();
      utterance.onerror = () => resolve();

      window.speechSynthesis.speak(utterance);
    });
  }

  public speakSentence(sentence: string): Promise<void> {
    return new Promise((resolve) => {
      if (!this.enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
        resolve();
        return;
      }

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(sentence);
      utterance.lang = 'en-US';
      utterance.rate = this.rate;
      utterance.pitch = 1.05;

      if (this.selectedVoice) {
        utterance.voice = this.selectedVoice;
      }

      utterance.onend = () => resolve();
      utterance.onerror = () => resolve();

      window.speechSynthesis.speak(utterance);
    });
  }
}

export const speechService = new SpeechService();
