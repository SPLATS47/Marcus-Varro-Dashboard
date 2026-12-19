const coverPortrait=document.getElementById('cover37').src;
const f = n => Number(n).toLocaleString('de-DE');
const bar = (n,m) => `<progress value="${Math.min(n,m)}" max="${m||1}"></progress>`;
const row = (a,b) => `<div class="line"><span>${a}</span><strong>${b}</strong></div>`;
