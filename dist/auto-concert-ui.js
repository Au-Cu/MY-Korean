/* Machine-selected practice candidates. They do not modify the core course. */
(function () {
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
  function candidates(kind, value) {
    const field = {word:'word_targets', grammar:'grammar_targets', course:'course_targets'}[kind];
    return (Array.isArray(window.autoConcertExamples) ? window.autoConcertExamples : []).filter(item =>
      field && Array.isArray(item[field]) && item[field].includes(value)
      && Array.isArray(item.time) && Number.isFinite(item.time[0]) && Number.isFinite(item.time[1])
      && item.time[1] > item.time[0] && assets(item.audio,'wav') && assets(item.standard_audio,'mp3') && sourceUrl(item));
  }
  window.autoExamplesExist = (kind, value) => candidates(kind, value).length > 0;
  window.autoLiveAudioEnabled = enabled;
  window.autoExampleControls = () => !window.hasLocalRecordings ? "<p>公开版提供合成朗读，原声请查看视频来源。</p>" : `<div class="auto-live-control"><span>现场音频：${enabled()?'开启':'关闭'}；合成朗读始终可用。</span> <button type="button" class="text-button" data-live-example-toggle aria-pressed="${enabled()}">${enabled()?'关闭现场音频':'开启现场音频'}</button></div>`;
  window.renderAutoExamples = (kind, value) => {
    const found = candidates(kind, value);
    if (!found.length) return '';
    return `<div class="auto-live-list">${found.map(item => `<section class="auto-live-example"><p class="auto-live-label">现场练习候选 · 机器识别</p><p class="kr">${escape(item.text)}</p><p class="roman">${escape(item.roman)}</p><p class="zh">${escape(item.zh)}</p>${item.tip?`<p class="auto-live-tip">${escape(item.tip)}</p>`:''}<p class="small-note">释义依据机器文字。成员、准确文字和音质未经听辨，可能有错误或现场噪声。</p><div class="auto-audio-row"><label>合成朗读<audio data-auto-player controls preload="none" src="${escape(item.standard_audio)}"></audio></label>${enabled()?`<label>现场候选<audio data-auto-player data-live-audio controls preload="none" src="${escape(item.audio)}"></audio></label>`:'<span class="small-note">现场音频已关闭</span>'}</div><p class="small-note">${escape(item.context)} · ${escape(item.date)} · ${escape(item.time[0])}–${escape(item.time[1])} 秒 · 说话人未确认 · <a href="${escape(sourceUrl(item))}" target="_blank" rel="noopener noreferrer">查看视频来源 ↗</a></p>${item.speaker_hint?`<p class="small-note">${escape(item.speaker_hint)} <a href="https://news.jtbc.co.kr/article/NB12198990" target="_blank" rel="noopener noreferrer">参考访谈 ↗</a></p>`:''}${reportUrl(item) && item.report_note?`<p class="small-note">${escape(item.report_note)} <a href="${escape(reportUrl(item))}" target="_blank" rel="noopener noreferrer">查看相关报道 ↗</a></p>`:''}</section>`).join('')}</div>`;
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
