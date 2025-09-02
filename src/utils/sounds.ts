// Simple sound feedback using Web Audio API
class SoundManager {
  private audioContext: AudioContext | null = null;

  constructor() {
    if (typeof window !== 'undefined' && 'AudioContext' in window) {
      this.audioContext = new AudioContext();
    }
  }

  private playTone(frequency: number, duration: number, type: OscillatorType = 'sine') {
    if (!this.audioContext) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
    oscillator.type = type;

    gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + duration);
  }

  playMove() {
    // Simple click sound
    this.playTone(800, 0.1, 'square');
  }

  playWin() {
    // Victory sound sequence
    setTimeout(() => this.playTone(523, 0.2), 0);   // C
    setTimeout(() => this.playTone(659, 0.2), 100); // E
    setTimeout(() => this.playTone(784, 0.3), 200); // G
  }

  playInvalidMove() {
    // Error sound
    this.playTone(200, 0.2, 'sawtooth');
  }
}

export const soundManager = new SoundManager();
