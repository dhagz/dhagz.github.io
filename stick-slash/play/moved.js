// The game was here first, for a few hours on 1 January 2027. Who has no heroes in this browser goes straight to the new
// address. Anybody else is told first, because heroes that are in no account are only here.
// This file and its line in index.html are the only changes to the game that was built then.
(() => {
  const NEW = 'https://stick-slash.dhagz.com/', SAVE = 'stick-slash-save';
  const read = key => { try { return JSON.parse(localStorage.getItem(key) ?? 'null'); } catch { return 'damaged'; } };
  // After signing out, the save is there but empty. What wasn't online yet then waits under another name
  const some = b => b !== null && !(Array.isArray(b.heroes) && b.heroes.length === 0);
  const heroes = () => some(read(SAVE)) || Object.keys(localStorage).some(k => k.startsWith(`${SAVE}-of-`) && read(k) !== null);
  const inAccount = () => !!read(`${SAVE}-mark`)?.user;
  // Google sends players back here with `code` in the address
  const back = new URLSearchParams(location.search).has('code');
  let any = true;
  try { any = heroes(); } catch { /* No storage, so nothing can be lost */ any = false; }
  if (!any && !back) { location.replace(NEW); return; }

  const tell = safe => {
    const box = document.createElement('div');
    box.id = 'moved';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Stick Slash has moved');
    box.innerHTML = `<style>#moved { position: fixed; inset: 0; z-index: 99999; display: grid; place-items: center; padding: 16px; background: #33343b99; touch-action: auto; }
#moved > div { max-width: 540px; max-height: 100%; overflow: auto; box-sizing: border-box; padding: 18px 24px; background: #fcfcfa; color: #33343b; border: 3px solid #33343b; border-radius: 12px 16px 10px 18px / 16px 10px 18px 12px; font: 20px/1.35 'Patrick Hand', system-ui, sans-serif; text-align: center; }
#moved h2 { margin: 0 0 6px; font: 32px/1.1 'Gochi Hand', cursive; } #moved p { margin: 0 0 14px; }
#moved :is(a, button) { display: inline-block; box-sizing: border-box; min-height: 48px; margin: 4px; padding: 9px 20px; border: 3px solid #33343b; border-radius: 11px 15px 10px 16px / 15px 10px 16px 11px; background: #fff; color: #33343b; font: inherit; text-decoration: none; cursor: pointer; }
#moved .main { background: #cfe3fb; }</style><div><h2>Stick Slash has moved</h2><p></p><span></span></div>`;
    box.querySelector('p').textContent = safe ? 'The game is now at stick-slash.dhagz.com. Sign in there with the same account, and your heroes will be there too.'
      : 'The game is now at stick-slash.dhagz.com. Your heroes are only in this browser: sign in here first, so that they can come along.';
    const go = document.createElement('a'), stay = document.createElement('button'), put = box.querySelector('span');
    go.href = NEW;
    go.textContent = 'Go to the new page';
    stay.textContent = safe ? 'Stay here' : 'Sign in here';
    (safe ? go : stay).className = 'main';
    stay.onclick = () => box.remove();
    put.append(...(safe ? [go, stay] : [stay]));
    // The game listens on the whole window
    for (const e of ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'keydown', 'keyup']) box.addEventListener(e, x => x.stopPropagation());
    document.body.append(box);
    (safe ? go : stay).focus();
  };
  addEventListener('DOMContentLoaded', () => {
    let safe = inAccount();
    if (!back || safe) tell(safe);
    // Tells again once the heroes have got into an account
    if (!safe) { const timer = setInterval(() => { if (inAccount() && heroes()) { clearInterval(timer); document.getElementById('moved')?.remove(); tell(true); } }, 1000); }
  });
})();
