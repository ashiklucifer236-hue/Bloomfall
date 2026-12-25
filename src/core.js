(() => {
  const B = window.Bloom;
  const paths = {
    arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
    chevron:'<path d="m9 5 7 7-7 7"/>',
    left:'<path d="m15 5-7 7 7 7"/>',
    settings:'<path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/><path d="m9 3-.8 2.2-2 .9L4 5.5 2.5 8l1.6 1.8v2.4L2.5 14 4 16.5l2.2-.6 2 .9L9 19h3l.8 2h2.4l.8-2 2-.9 2.2.6 1.5-2.5-1.6-1.8v-2.4L22 10l-1.5-2.5-2.2.6-2-.9L15.5 5h-2.4l-.8-2Z" transform="translate(1 -1) scale(.94)"/>',
    sound:'<path d="M3 9h4l5-4v14l-5-4H3Zm13-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
    mute:'<path d="M3 9h4l5-4v14l-5-4H3Zm13 0 6 6m0-6-6 6"/>',
    person:'<path d="M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 21v-2c0-4 3-6 8-6s8 2 8 6v2Z"/>',
    atlas:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Zm6-3v15m6-12v15"/>',
    armory:'<path d="M12 2 4 8l2 9 6 5 6-5 2-9Zm0 4v12m-5-9 5 3 5-3"/>',
    spell:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z"/>',
    book:'<path d="M12 6c-3-3-7-3-10-2v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 2Zm0 0v15"/>',
    lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
    play:'<path d="m8 4 12 8-12 8Z"/>',
    close:'<path d="m5 5 14 14M19 5 5 19"/>',
    pause:'<path d="M8 5v14m8-14v14"/>',
    check:'<path d="m4 12 5 5L20 6"/>',
    diamond:'<path d="m12 2 9 10-9 10-9-10Z"/>'
  };
  B.icon = (name, size=22) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || ''}</svg>`;
  B.flower = `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M32 4c-8 10-11 18 0 28 11-10 8-18 0-28Z"/><path d="M32 60c-8-10-11-18 0-28 11 10 8 18 0 28Z"/><path d="M4 32c10-8 18-11 28 0-10 11-18 8-28 0Z"/><path d="M60 32c-10-8-18-11-28 0 10 11 18 8 28 0Z"/><path d="M11 11c13 1 21 5 21 21-16 0-20-8-21-21Zm42 42c-13-1-21-5-21-21 16 0 20 8 21 21ZM53 11c-1 13-5 21-21 21 0-16 8-20 21-21ZM11 53c1-13 5-21 21-21 0 16-8 20-21 21Z"/></g><circle cx="32" cy="32" r="3" fill="currentColor"/></svg>`;
  B.relicArt=(index)=>{
    const colors=['#e99ab3','#a8bde8','#eea176','#b49aec','#f0cc95'],color=colors[index%colors.length],n=5+index;
    const petals=Array.from({length:n},(_,i)=>`<path transform="rotate(${i*360/n} 80 58)" d="M80 58 68 34 80 13 92 34Z" fill="${color}" fill-opacity=".23" stroke="${color}" stroke-width="1.2"/><path transform="rotate(${i*360/n} 80 58)" d="M80 58V13" stroke="${color}" stroke-opacity=".6"/>`).join('');
    return `<svg viewBox="0 0 160 116" aria-hidden="true"><g fill="none" stroke="${color}"><circle cx="80" cy="58" r="48" stroke-opacity=".45"/><circle cx="80" cy="58" r="53" stroke-opacity=".2" stroke-dasharray="2 4"/>${petals}<path d="m80 48 9 10-9 10-9-10Z" fill="${color}"/><path d="M15 58h12m106 0h12" stroke-opacity=".5"/></g></svg>`;
  };
  const key = 'bloomfall.save';
  const settingsKey = 'bloomfall.settings';
  const defaults = () => ({version:1, character:null, completed:[], challenges:[], weapon:'charm', spell:'bloom', archive:[], achievements:[]});
  const settingsDefaults = () => ({version:1, music:.35, sfx:.6, voice:.8, quality:'Medium', keys:{...B.data.keys}, motion:true, narration:false, trailerVoice:true});
  function read(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }
  function write(k,v) { try { localStorage.setItem(k,JSON.stringify(v)); return true; } catch { return false; } }
  const saved = read(key);
  // Unknown future versions are left untouched until the user starts a new game.
  B.hasStoredSave=!!saved;
  B.save = saved && saved.version === 1 ? {...defaults(),...saved} : null;
  B.settings = {...settingsDefaults(), ...(read(settingsKey) || {})};
  B.settings.keys = {...B.data.keys,...B.settings.keys};
  B.newSave = character => { B.save = {...defaults(),character}; return B.persist(); };
  B.persist = () => {
    const ok=B.save?write(key,B.save):false;
    if(ok)B.hasStoredSave=true;
    return ok;
  };
  B.saveSettings = () => write(settingsKey,B.settings);
  B.reset = () => { B.save = null;B.hasStoredSave=false; try { localStorage.removeItem(key); } catch {} };
  B.keyLabel = code => code === 'Space' ? 'Space' : code.replace(/^Key|^Digit|^Arrow/,'');
  B.weaponName = key => key==='charm'&&B.save?.character==='maliha'?'Blossom Blade':B.data.weapons[key].name;
  B.unlocked = item => (B.save?.completed.length || 0) >= (item.requires ?? item.requirement ?? 0);
  B.complete = id => {
    if (!B.save) return;
    const v = B.data.variants[id];
    const list = v.challenge ? B.save.challenges : B.save.completed;
    if (!list.includes(id)) list.push(id);
    if (!B.save.achievements.includes('first-light')) B.save.achievements.push('first-light');
    if(B.save.completed.length>=3&&!B.save.achievements.includes('three-timelines'))B.save.achievements.push('three-timelines');
    if(id==='villain'&&!B.save.achievements.includes('veil-mended'))B.save.achievements.push('veil-mended');
    B.persist();
  };
  class Soundscape {
    constructor() { this.ctx=null; this.mode='menu'; this.step=0; this.timer=null; }
    unlock() {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!this.ctx) {
          this.ctx = new AC();
          this.music = this.ctx.createGain(); this.music.connect(this.ctx.destination);
          this.effects = this.ctx.createGain(); this.effects.connect(this.ctx.destination);
          this.volume();
        }
        if (this.ctx.state === 'suspended') this.ctx.resume().catch(()=>{});
        if (!this.timer) this.timer = setInterval(()=>this.tick(),650);
      } catch {}
    }
    volume() {
      if (!this.ctx) return;
      this.music.gain.value = B.settings.music * .22;
      this.effects.gain.value = B.settings.sfx * .22;
    }
    note(freq, duration, level, bus, type='sine', delay=0) {
      if (!this.ctx || this.ctx.state !== 'running' || document.hidden) return;
      const t = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
      osc.type=type; osc.frequency.value=freq;
      gain.gain.setValueAtTime(.0001,t);
      gain.gain.exponentialRampToValueAtTime(Math.max(.001,level),t+.025);
      gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
      osc.connect(gain); gain.connect(bus); osc.start(t); osc.stop(t+duration+.02);
      osc.onended=()=>{osc.disconnect();gain.disconnect();};
    }
    percussion(bus,level=.15,delay=0,bright=false){
      if(!this.ctx||this.ctx.state!=='running'||document.hidden)return;
      const t=this.ctx.currentTime+delay,buffer=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.16),this.ctx.sampleRate);
      const data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*(1-i/data.length);
      const src=this.ctx.createBufferSource(),filter=this.ctx.createBiquadFilter(),gain=this.ctx.createGain();
      src.buffer=buffer;filter.type=bright?'highpass':'lowpass';filter.frequency.value=bright?3200:380;
      gain.gain.setValueAtTime(level,t);gain.gain.exponentialRampToValueAtTime(.001,t+.15);
      src.connect(filter);filter.connect(gain);gain.connect(bus);src.start(t);src.onended=()=>{src.disconnect();filter.disconnect();gain.disconnect();};
    }
    reveal(id,shot){
      const mode='reveal-'+id;
      if(this.mode!==mode){this.step=0;this.shot=-1;this.mode=mode;}
      if(this.shot!==shot){this.shot=shot;this.effect(shot===3?'reveal':'magic');}
    }
    tick() {
      if (!this.ctx || document.hidden || B.settings.music === 0) return;
      if(this.mode.startsWith('reveal-')){
        const af=this.mode==='reveal-afifa',step=this.step++,build=.3+(this.shot||0)*.2;
        const chords=af?[[146.83,174.61,220],[130.81,155.56,196],[116.54,146.83,174.61],[130.81,164.81,196]]:
          [[110,130.81,164.81],[103.83,123.47,155.56],[98,116.54,146.83],[110,155.56,196]];
        const chord=chords[Math.floor(step/8)%4],pitch=chord[[0,2,1,2,0,1,2,1][step%8]];
        this.note(pitch*(af?2:1),af?1.3:.8,.16*build,this.music,af?'sine':'triangle');
        if(af)this.note(pitch*4,.65,.035*build,this.music,'sine',.04);
        if(step%4===0){
          for(const f of chord){this.note(f,2.5,.045*build,this.music,'triangle');this.note(f*1.002,2.3,.025*build,this.music,'sine');}
          this.note(chord[0]/2,2,.13*build,this.music,'sine');
        }
        if(!af||this.shot>=2){this.percussion(this.music,.16*build,0,af);if(!af&&this.shot>=2)this.percussion(this.music,.07*build,.28,true);}
        return;
      }
      const palettes={
        fight:[[146.83,174.61,220],[130.81,164.81,196],[146.83,196,233.08],[130.81,155.56,196]],
        boss:[[110,130.81,164.81],[103.83,123.47,155.56],[110,155.56,196],[98,116.54,146.83]],
        story:[[146.83,174.61,220],[130.81,155.56,196],[116.54,146.83,174.61],[130.81,164.81,196]],
        selection:[[130.81,164.81,196],[146.83,174.61,220],[116.54,146.83,174.61],[130.81,155.56,196]],
        menu:[[130.81,155.56,196],[116.54,146.83,174.61],[110,130.81,164.81],[116.54,155.56,196]]
      };
      const chords=palettes[this.mode]||palettes.menu;
      const chord=chords[Math.floor(this.step/8)%4];
      this.note(chord[[0,2,1,2,0,1,2,1][this.step%8]] * (this.step%3===0?2:1),1.5,.17,this.music,'sine');
      if (this.step%8===0) this.note(chord[0]/2,4,.18,this.music,'triangle');
      this.step++;
    }
    effect(kind='click') {
      if (!this.ctx) return;
      if(['fan','blade','dash','magic','finisher','reveal','select-afifa','select-maliha'].includes(kind)){
        const freq={fan:740,blade:340,dash:180,magic:620,finisher:240,reveal:440,'select-afifa':784,'select-maliha':294}[kind];
        this.note(freq,.25,.25,this.effects,kind==='blade'||kind==='dash'?'triangle':'sine');
        this.note(freq*(kind==='blade'?.75:1.5),.35,.13,this.effects,'sine',.04);
        if(['blade','dash','finisher','reveal','select-maliha'].includes(kind))this.percussion(this.effects,.28,0,kind==='blade');
        return;
      }
      const f={click:520,hit:125,block:330,dodge:260,special:660,win:523}[kind] || 520;
      this.note(f,.17,.32,this.effects,kind==='hit'?'triangle':'sine');
      if (kind==='special' || kind==='win') this.note(f*1.5,.35,.18,this.effects,'sine',.07);
    }
  }
  B.audio = new Soundscape();
  let voiceAudio=null,voiceToken=0;
  B.stopNarration=()=>{voiceToken++;if(voiceAudio){voiceAudio.pause();voiceAudio=null;}if('speechSynthesis' in window)window.speechSynthesis.cancel();};
  B.trailerNarrate=(id,shot,text,done)=>{
    B.stopNarration();const token=voiceToken;
    if(!B.settings.trailerVoice)return false;
    const finish=()=>{if(token===voiceToken)done();};
    const speakSystem=()=>{
      if(!('speechSynthesis' in window))return false;
      const speech=new SpeechSynthesisUtterance(text),voices=window.speechSynthesis.getVoices().filter(v=>v.lang.startsWith('en'));
      if(voices.length)speech.voice=voices[(id==='afifa'?0:Math.min(1,voices.length-1))];
      speech.rate=id==='afifa' ? .88 : 1.02;speech.pitch=id==='afifa'?1.13:.86;
      speech.volume=B.settings.voice;speech.onend=finish;speech.onerror=finish;
      window.speechSynthesis.speak(speech);return true;
    };
    const src=B.voices?.[id+'-'+shot];
    if(src){
      voiceAudio=new Audio(src);voiceAudio.volume=B.settings.voice;voiceAudio.onended=finish;
      voiceAudio.play().catch(()=>{if(token===voiceToken&&!speakSystem())done();});return true;
    }
    return speakSystem();
  };
  B.narrate=text=>{
    B.stopNarration();
    if(B.settings.narration&&'speechSynthesis' in window){
      const speech=new SpeechSynthesisUtterance(text);speech.rate=.9;window.speechSynthesis.speak(speech);
    }
  };
  document.addEventListener('pointerdown',()=>B.audio.unlock(),{once:true});
  document.addEventListener('keydown',()=>B.audio.unlock(),{once:true});
})();
