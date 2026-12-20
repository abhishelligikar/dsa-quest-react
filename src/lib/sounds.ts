/** Simple sound effects for the DSA Quest app. All sounds are generated
 *  programmatically using the Web Audio API — no external audio files needed.
 */

interface SoundOptions {
  frequency?: number
  type?: OscillatorType
  duration?: number
  volume?: number
}

let audioContext: AudioContext | null = null

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
  }
  return audioContext
}

function playTone(options: SoundOptions = {}) {
  const {
    frequency = 440,
    type = 'sine',
    duration = 0.1,
    volume = 0.1,
  } = options

  try {
    const ctx = getAudioContext()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = type as OscillatorType
    osc.frequency.setValueAtTime(frequency, ctx.currentTime)

    gain.gain.setValueAtTime(volume, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start()
    osc.stop(ctx.currentTime + duration)
  } catch {
    // Audio may be blocked by browser; silently ignore.
  }
}

export const sounds = {
  correct: () =>
    playTone({ frequency: 660, type: 'sine', duration: 0.12, volume: 0.15 }),
  wrong: () =>
    playTone({ frequency: 220, type: 'sawtooth', duration: 0.2, volume: 0.15 }),
  levelUp: () => {
    playTone({ frequency: 523, type: 'sine', duration: 0.15, volume: 0.2 })
    setTimeout(() => playTone({ frequency: 659, type: 'sine', duration: 0.15, volume: 0.2 }), 100)
    setTimeout(() => playTone({ frequency: 784, type: 'sine', duration: 0.3, volume: 0.2 }), 200)
  },
  badge: () =>
    playTone({ frequency: 880, type: 'sine', duration: 0.2, volume: 0.2 }),
  click: () =>
    playTone({ frequency: 440, type: 'square', duration: 0.05, volume: 0.05 }),
  hint: () =>
    playTone({ frequency: 330, type: 'triangle', duration: 0.15, volume: 0.12 }),
  xp: () =>
    playTone({ frequency: 554, type: 'sine', duration: 0.1, volume: 0.1 }),
}

export function playSound(
  name: keyof typeof sounds,
  enabled: boolean
): void {
  if (!enabled) return
  sounds[name]()
}
