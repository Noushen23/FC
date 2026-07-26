(function (window) {
  const state = {
    context: null,
    masterGain: null,
    droneGain: null,
    padGain: null,
    shimmerGain: null,
    oscillators: [],
    playing: false,
    started: false,
    mood: 'cosmic'
  };

  const moods = {
    cosmic: { drone: 58, pad: 116, shimmer: 880, master: 0.19, droneGain: 0.16, padGain: 0.08, shimmerGain: 0.02 },
    'golden-dawn': { drone: 62, pad: 132, shimmer: 960, master: 0.18, droneGain: 0.14, padGain: 0.09, shimmerGain: 0.018 },
    'memory-rose': { drone: 54, pad: 104, shimmer: 780, master: 0.17, droneGain: 0.12, padGain: 0.08, shimmerGain: 0.016 },
    'memory-gallery': { drone: 50, pad: 98, shimmer: 720, master: 0.16, droneGain: 0.11, padGain: 0.07, shimmerGain: 0.014 },
    'intimate-letter': { drone: 48, pad: 88, shimmer: 640, master: 0.14, droneGain: 0.1, padGain: 0.06, shimmerGain: 0.012 },
    bloom: { drone: 60, pad: 124, shimmer: 920, master: 0.18, droneGain: 0.13, padGain: 0.09, shimmerGain: 0.018 },
    legacy: { drone: 52, pad: 112, shimmer: 760, master: 0.17, droneGain: 0.11, padGain: 0.07, shimmerGain: 0.014 },
    dream: { drone: 64, pad: 136, shimmer: 1020, master: 0.18, droneGain: 0.12, padGain: 0.08, shimmerGain: 0.018 },
    horizon: { drone: 57, pad: 120, shimmer: 840, master: 0.17, droneGain: 0.11, padGain: 0.08, shimmerGain: 0.015 },
    promise: { drone: 55, pad: 108, shimmer: 760, master: 0.16, droneGain: 0.1, padGain: 0.07, shimmerGain: 0.013 },
    finale: { drone: 49, pad: 94, shimmer: 640, master: 0.22, droneGain: 0.12, padGain: 0.08, shimmerGain: 0.02 }
  };

  function createVoice(type, frequency, detune) {
    const oscillator = state.context.createOscillator();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    oscillator.detune.value = detune;
    oscillator.connect(state.gain);
    oscillator.start();
    state.oscillators.push(oscillator);
  }

  function ensure() {
    if (state.context) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    state.context = new AudioContextClass();
    state.masterGain = state.context.createGain();
    state.droneGain = state.context.createGain();
    state.padGain = state.context.createGain();
    state.shimmerGain = state.context.createGain();
    state.masterGain.gain.value = 0.0;
    state.droneGain.gain.value = 0.16;
    state.padGain.gain.value = 0.08;
    state.shimmerGain.gain.value = 0.02;
    state.droneGain.connect(state.masterGain);
    state.padGain.connect(state.masterGain);
    state.shimmerGain.connect(state.masterGain);
    state.masterGain.connect(state.context.destination);
    createVoice('sine', 58, 0);
    createVoice('triangle', 116, 5);
    createVoice('sine', 880, -8);
    state.started = true;
  }

  function applyMood() {
    const mood = moods[state.mood] || moods.cosmic;
    if (!state.context) return;
    state.masterGain.gain.setTargetAtTime(state.playing ? mood.master * state.baseVolume : 0, state.context.currentTime, 0.08);
    state.droneGain.gain.setTargetAtTime(mood.droneGain, state.context.currentTime, 0.12);
    state.padGain.gain.setTargetAtTime(mood.padGain, state.context.currentTime, 0.12);
    state.shimmerGain.gain.setTargetAtTime(mood.shimmerGain, state.context.currentTime, 0.12);
    state.oscillators[0]?.frequency.setTargetAtTime(mood.drone, state.context.currentTime, 0.2);
    state.oscillators[1]?.frequency.setTargetAtTime(mood.pad, state.context.currentTime, 0.2);
    state.oscillators[2]?.frequency.setTargetAtTime(mood.shimmer, state.context.currentTime, 0.2);
  }

  function setVolume(value) {
    ensure();
    state.baseVolume = CalypsoUtils.clamp(Number(value), 0, 1);
    applyMood();
  }

  function toggle() {
    ensure();
    state.playing = !state.playing;
    if (state.context.state === 'suspended') {
      state.context.resume();
    }
    applyMood();
    return state.playing;
  }

  function setMood(mood) {
    state.mood = mood || 'cosmic';
    ensure();
    applyMood();
  }

  function pulse(mood) {
    if (!state.context || !state.playing) return;
    const selected = moods[mood || state.mood] || moods.cosmic;
    state.shimmerGain.gain.cancelScheduledValues(state.context.currentTime);
    state.shimmerGain.gain.setValueAtTime(selected.shimmerGain * 0.6, state.context.currentTime);
    state.shimmerGain.gain.exponentialRampToValueAtTime(selected.shimmerGain * 1.8, state.context.currentTime + 0.12);
    state.shimmerGain.gain.exponentialRampToValueAtTime(selected.shimmerGain, state.context.currentTime + 0.8);
  }

  window.CalypsoMusic = { ensure, setVolume, toggle, setMood, pulse, state };
})(window);