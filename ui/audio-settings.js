
/* KIDS PRO UPGRADE: Audio mute + sliders logic */
(function(){
  const muteCb = document.getElementById('muteAll');
  const mus = document.getElementById('volMusic');
  const sfx = document.getElementById('volSfx');

  function setMuted(m){
    try{ if(window.Howler) Howler.mute(m); }catch(e){}
    if(window.AudioManager?.setMuted) AudioManager.setMuted(m);
    localStorage.setItem('kpMuted', m?'1':'0');
  }
  function setMusicVol(v){
    if(window.AudioManager?.setMusicVolume) AudioManager.setMusicVolume(v);
    localStorage.setItem('kpMusicVol', String(v));
  }
  function setSfxVol(v){
    if(window.AudioManager?.setSfxVolume) AudioManager.setSfxVolume(v);
    localStorage.setItem('kpSfxVol', String(v));
  }

  // init
  window.addEventListener('load',()=>{
    if(!muteCb) return;
    muteCb.checked = localStorage.getItem('kpMuted')==='1';
    setMuted(muteCb.checked);
    if(mus){ mus.value = parseFloat(localStorage.getItem('kpMusicVol')||'1'); setMusicVol(mus.value); }
    if(sfx){ sfx.value = parseFloat(localStorage.getItem('kpSfxVol')||'1'); setSfxVol(sfx.value); }

    muteCb.addEventListener('change', e=>setMuted(e.target.checked));
    mus && mus.addEventListener('input', e=>setMusicVol(parseFloat(e.target.value)));
    sfx && sfx.addEventListener('input', e=>setSfxVol(parseFloat(e.target.value)));
  });
})();
