/* Machine-selected practice candidates. They do not modify the core course. */
(function () {
  window.hasLocalRecordings=typeof embeddedAudio==='undefined';
  const key = 'my-concert-live-audio-enabled';
  let memorySetting = true;
  let storageAvailable = true;
  function enabled() { if(!window.hasLocalRecordings)return false;
    if (!storageAvailable) return memorySetting;
    try { return localStorage.getItem(key) !== '0'; } catch (_) { storageAvailable = false; return memorySetting; }
  }
  function escape(s) {
    return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  function assets(path, extension) {
    return typeof path === 'string' && new RegExp('^live-audio/[a-f0-9]{64}\\.'+extension+'$').test(path);
  }
  function sourceUrl(item) {
    try {
      const url = new URL(item.video);
      if (url.username || url.password || url.port || url.hash) return '';
      if (url.protocol === 'https:' && url.hostname === 'www.youtube.com' && url.pathname === '/watch'
          && [...url.searchParams.keys()].length === 1 && /^[A-Za-z0-9_-]{11}$/.test(url.searchParams.get('v') || '')) {
        url.searchParams.set('t', String(Math.floor(item.time[0])));
        return url.href;
      }
      if (url.protocol !== 'https:' || url.hostname !== 'www.bilibili.com' || !/^\/video\/BV[A-Za-z0-9]+\/$/.test(url.pathname)) return '';
      if ([...url.searchParams.keys()].some(k => k !== 'p') || url.searchParams.getAll('p').length > 1) return '';
      if (url.searchParams.has('p') && !/^\d+$/.test(url.searchParams.get('p'))) return '';
      url.searchParams.set('t', String(Math.floor(item.time[0])));
      return url.href;
    } catch (_) { return ''; }
  }
  function reportUrl(item) {
    try {
      const url = new URL(item.report_url);
      return url.protocol === 'https:' && !url.username && !url.password && !url.port && url.hostname === 'www.newspim.com' && /^\/news\/view\/\d+$/.test(url.pathname) && !url.search && !url.hash ? url.href : '';
    } catch (_) { return ''; }
  }
  // Only reviewed matches. A shared syllable is not enough to establish a grammar target.
  const extra={
    'greeting-myk-2025':[[],[],[48]],
    'thanks-yeongdong-2023':[[],[],[24,48,51,53]],
    'happy-time-seoul-2025':[['시간'],[3],[23,26,47,51]],
    'enjoyed-yeongdong-2023':[['시간'],[],[6,24]],
    'which-song-seoul-2024':[[],[],[6,24]],
    'last-tour-seoul-2025':[[],[],[43,57]],
    'thank-you-tokyo-2024':[[],[0],[4,13]],
    'photo-fanmeeting-seoul-2026':[[],[],[53]],
    'together-seoul-2025':[['함께'],[],[47]],
    'safety-yeongdong-2023':[['우리','무대'],[],[4,27,53]],
    'weather-tokyo-2024':[['많이','좋다'],[],[8,52]],
    'support-tokyo-2024':[['항상'],[],[]],
    'tired-seoul-2025':[[],[],[53]]
  };
  function matches(item,kind,value,field){

    if(!field)return false;
    // A shared word like 같이 cannot stand in for a plan or a comparison.
    if(kind==='course' && value===11 && !/거예요/.test(item.text))return false;
    if(kind==='course' && value===29 && !/보다/.test(item.text))return false;
    if(kind==='course' && value===13 && ['thank-you-tokyo-2024','tired-seoul-2025'].includes(item.id))return false;
    return item[field]?.includes(value)||extra[item.id]?.[{word:0,grammar:1,course:2}[kind]]?.includes(value);
  }
  window.preferredClip=word=>candidates('word',word)[0];
  function candidates(kind, value) {
    const field = {word:'word_targets', grammar:'grammar_targets', course:'course_targets'}[kind];
    return (Array.isArray(window.autoConcertExamples) ? window.autoConcertExamples : []).filter(item =>
      (kind==='recordings'||(field && Array.isArray(item[field]) && matches(item,kind,value,field)))
      && Array.isArray(item.time) && Number.isFinite(item.time[0]) && Number.isFinite(item.time[1])
      && item.time[1] > item.time[0] && assets(item.audio,'wav') && assets(item.standard_audio,'mp3') && sourceUrl(item));
  }
  window.liveClipCount=()=>window.hasLocalRecordings?candidates('recordings').length:0;
  window.autoExamplesExist = (kind, value) => candidates(kind, value).length > 0;
  window.autoLiveAudioEnabled = enabled;
  window.autoExampleControls = () => !window.hasLocalRecordings ? "<p>离线包提供合成朗读，联网后可在免登录版听现场原声。</p>" : `<div class="auto-live-control"><span>现场音频：${enabled()?'开启':'关闭'}；合成朗读始终可用。</span> <button type="button" class="text-button" data-live-example-toggle aria-pressed="${enabled()}">${enabled()?'关闭现场音频':'开启现场音频'}</button></div>`;
  window.renderAutoExamples = (kind, value) => {
    const found = candidates(kind, value);
    if (!found.length) return '';
    return `<div class="auto-live-list">${found.map(item => `<section class="auto-live-example"><p class="auto-live-label">现场听力</p><p class="kr">${escape(item.text)}</p><p class="roman">${escape(item.roman)}</p><p class="zh">${escape(item.zh)}</p>${item.tip?`<ul class="auto-live-tip">${item.tip.split(/[；。]/).map(t=>t.trim()).filter(Boolean).map(t=>`<li>${escape(t)}</li>`).join("")}</ul>`:''}<div class="auto-audio-row">${enabled()?`<label>现场原声<audio data-auto-player data-live-audio controls preload="none" src="${escape(item.audio)}"></audio></label>`:window.hasLocalRecordings?'<span class="small-note">现场音频已关闭</span>':''}<label>合成朗读<audio data-auto-player controls preload="none" src="${escape(item.standard_audio)}"></audio></label></div><p class="small-note">${escape(item.context.replaceAll("候选",""))} · ${escape(item.date)} · <a href="${escape(sourceUrl(item))}" target="_blank" rel="noopener noreferrer">查看视频来源 ↗</a></p></section>`).join('')}</div>`;
  };
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-live-example-toggle]');
    if (!button) return;
    const next = !enabled();
    document.querySelectorAll('audio[data-live-audio]').forEach(audio => audio.pause());
    memorySetting = next;
    try { localStorage.setItem(key, next?'1':'0'); } catch (_) { storageAvailable = false; }
    if (typeof render === 'function') render();
  });
  document.addEventListener('play', event => {
    if (!event.target.matches?.('audio[data-auto-player]')) return;
    document.querySelectorAll('audio[data-auto-player]').forEach(audio => { if (audio !== event.target) audio.pause(); });
    if (typeof currentAudio !== 'undefined' && currentAudio) currentAudio.pause();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
  }, true);
})();
