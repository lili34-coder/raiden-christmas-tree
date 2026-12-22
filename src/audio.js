;(() => {
  'use strict';
  // One phrase spans eight bars of 12/8. The upper and lower voices vary independently.
  const step = 0.355;
  const harmony = [
    [35,47,54,57,62,66], [31,43,50,57,59,66],
    [38,50,54,57,64,69], [33,45,52,57,59,64],
    [35,47,54,57,62,66], [31,43,50,57,62,66],
    [40,47,52,55,62,66], [33,45,52,57,61,64]
  ];
  const melody = [
    [0,78, 3,81, 5,83, 9,76], [2,74, 6,71, 10,74],
    [0,76, 2,78, 6,81, 9,78], [3,76, 8,69],
    [0,71, 3,74, 4,76, 7,78, 10,81], [0,83, 5,81, 8,78],
    [1,76, 4,74, 9,71], [0,69, 6,76, 10,78]
  ];
  const echoes = [
    [1,74, 4,71, 9,78], [0,83, 3,81, 8,74],
    [3,78, 7,81, 9,86], [1,83, 3,81, 6,76],
    [2,78, 5,74, 6,71, 9,69], [0,71, 4,74, 9,78],
    [1,76, 7,71, 10,74], [0,76, 5,81]
  ];
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  let ctx, mix, main, noise, timer, sleeper, next = 0, count = 0;
  let enabled = false, lastFx = -1, chimeIndex = 0;

  function init() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    mix = ctx.createGain();
    main = ctx.createGain();
    main.gain.value = 0;
    mix.connect(main);
    main.connect(ctx.destination);

    // A short, diffuse stereo tail and a single quiet, tempo-synced reflection.
    const room = ctx.createConvolver();
    const impulse = ctx.createBuffer(2, Math.round(ctx.sampleRate * 1.9), ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const data = impulse.getChannelData(c);
      let b = 0;
      for (let i = 0; i < data.length; i++) {
        b = b * .74 + (Math.random() - .5);
        data[i] = b * (1 - i / data.length) ** 3;
      }
    }
    room.buffer = impulse;
    const wet = ctx.createGain();
    wet.gain.value = .23;
    mix.connect(room).connect(wet).connect(main);
    const delay = ctx.createDelay(), decay = ctx.createGain();
    delay.delayTime.value = step * 1.5;
    decay.gain.value = .11;
    mix.connect(delay).connect(decay).connect(main);
    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    next = ctx.currentTime + .08;
  }

  function envelope(source, t, level, attack, life, pan) {
    const gain = ctx.createGain(), amp = gain.gain;
    amp.setValueAtTime(0, t);
    amp.linearRampToValueAtTime(level, t + attack);
    amp.exponentialRampToValueAtTime(.00001, t + life);
    source.connect(gain);
    if (pan && ctx.createStereoPanner) {
      const panner = ctx.createStereoPanner();
      panner.pan.value = pan;
      gain.connect(panner).connect(mix);
    } else gain.connect(mix);
  }

  function tone(t, pitch, level, attack, life, pan = 0, end = pitch) {
    const osc = ctx.createOscillator();
    osc.frequency.setValueAtTime(pitch, t);
    if (end !== pitch) osc.frequency.exponentialRampToValueAtTime(end, t + life * .72);
    envelope(osc, t, level, attack, life, pan);
    osc.start(t);
    osc.stop(t + life + .01);
  }

  function bell(t, note, level, pan) {
    const f = hz(note);
    tone(t, f, level, .011, 3.6, pan);
    tone(t, f * 2.003, level * .27, .006, 1.4, -pan);
    tone(t, f * 3.97, level * .096, .003, .59, pan);
  }

  function wind(t, low, high, level, rise, length) {
    const src = ctx.createBufferSource(), filter = ctx.createBiquadFilter();
    src.buffer = noise;
    filter.type = 'bandpass';
    filter.Q.value = 1.2;
    filter.frequency.setValueAtTime(low, t);
    filter.frequency.exponentialRampToValueAtTime(high, t + length);
    src.connect(filter);
    envelope(filter, t, level, rise, length, 0);
    src.start(t);
    src.stop(t + length);
  }

  function beat(i, t) {
    const bar = Math.floor(i / 12) % 8, phrase = Math.floor(i / 96), k = i % 12;
    const notes = harmony[bar], motif = (phrase % 2 ? echoes : melody)[bar];
    if (!k) {
      notes.forEach((n, j) => {
        const pan = j < 2 ? 0 : j % 2 ? .4 : -.4;
        const v = [.093,.064,.04,.033,.027,.021][j];
        tone(t + j * .051, hz(n), v, .55 + j * .14, 9.2, pan);
        if (j >= 2) tone(t + .22, hz(n) * 1.002, v * .48, 1.55, 8.4, -pan);
      });
    }
    if (k === 6 || (phrase % 3 === 1 && k === 3))
      tone(t, hz(notes[k === 6 ? 1 : 2]), .036, .025, 2.9, .16);
    for (let p = 0; p < motif.length; p += 2) {
      if (k !== motif[p]) continue;
      const level = p === 0 ? .068 : k % 3 ? .036 : .049;
      bell(t, motif[p+1], level, .4 * Math.sin(i * 2.3));
      if (p === 0 && (bar + phrase) % 3 === 0)
        bell(t + step * 1.5, motif[p+1] + 12, .016, -.62);
    }
  }

  function schedule() {
    if (!enabled) return;
    const now = ctx.currentTime;
    if (next < now) next = now + .02;
    while (next < now + .45) {
      beat(count++, next);
      next += step;
    }
  }

  function setEnabled(value) {
    if (!value && !enabled) return false;
    try {
      if (!ctx) init();
      if (value && ctx.state !== 'running') ctx.resume().catch(() => {});
      if (enabled === !!value) return enabled;
      clearTimeout(sleeper);
      enabled = !!value;
      main.gain.setTargetAtTime(enabled ? .6 : 0, ctx.currentTime, enabled ? .065 : .055);
      if (enabled) {
        schedule();
        timer = setInterval(schedule, 130);
      } else {
        clearInterval(timer);
        sleeper = setTimeout(() => {
          if (!enabled && ctx.state === 'running') ctx.suspend().catch(() => {});
        }, 400);
      }
    } catch (_) {
      enabled = false;
      clearInterval(timer);
      if (ctx && ctx.close) ctx.close().catch(() => {});
      ctx = null;
    }
    return enabled;
  }

  function play(name) {
    if (!enabled || !ctx || ctx.state !== 'running') return;
    const t = ctx.currentTime + .008;
    if (t - lastFx < .1) return;
    lastFx = t;
    if (name === 'burst') {
      wind(t, 4200, 140, .2, .025, 1.6);
      tone(t, 150, .16, .016, 1.4, 0, 38);
      [90,86,81,78,76,71].forEach((n,i) => bell(t+i*.072, n, .033, .7-i*.28));
    } else if (name === 'gather') {
      wind(t, 160, 3900, .11, .67, 1.16);
      [59,66,71,74,78,81,83].forEach((n,i) => bell(t+i*.104, n, .025+i*.004, i*.2-.6));
    } else if (name === 'flash') {
      wind(t, 5400, 300, .23, .005, .34);
      wind(t+.03, 280, 75, .44, .06, 1.73);
      tone(t, 114, .14, .008, 1.08, 0, 43);
    } else if (name === 'chime') {
      const n = [78,81,83,86,88,83,81,76][chimeIndex++ % 8];
      bell(t, n, .045, .35 * Math.sin(chimeIndex));
    }
  }
  window.TreeAudio = {setEnabled, play};
})();
