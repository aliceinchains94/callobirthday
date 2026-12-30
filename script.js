const $ = s => document.querySelector(s);
const all = s => document.querySelectorAll(s);

const decor = ['🐦','🍭','🕊️','🍬','🐦','🎸','🍭','🐤','📼','🍬','🕊️','💿'];
decor.forEach((d, i) => {
  const s = document.createElement('span');
  s.textContent = d;
  s.style.left = (i % 2 ? 88 - (i % 3) * 4 : 2 + (i % 3) * 4) + '%';
  s.style.top = (i * 8 + 3) + '%';
  s.style.animationDelay = -i * 0.6 + 's';
  $('#decor').append(s);
});

all('.flags').forEach(f => f.innerHTML = [...f.dataset.text].map(c => `<span>${c}</span>`).join(''));
$('.candles').innerHTML = '<i></i>'.repeat(18);
$('#days').innerHTML = ['M','T','W','T','F','S','S',''].map(d => `<b>${d}</b>`).join('') +
  Array.from({length: 31}, (_, i) => `<span class="day${i + 1}">${i + 1}</span>`).join('');

all('.gift').forEach(b => b.onclick = () => {
  all('.box').forEach(x => x.hidden = x.id !== b.dataset.box);
  all('.gift').forEach(x => x.classList.toggle('on', x === b));
  $('#' + b.dataset.box).scrollIntoView({behavior: 'smooth'});
});

let n = 1;
const total = 18;
const words = letter.split(' ');
const pages = Array.from({length: total}, (_, i) => words.slice(Math.round(i * words.length / total), Math.round((i + 1) * words.length / total)).join(' ').trim());
function show() {
  $('#page').textContent = pages[n - 1];
  $('#count').textContent = `${n} / ${total}`;
  $('#prev').disabled = n === 1;
  $('#next').disabled = n === total;
  $('#letter').scrollTop = 0;
}
$('#pull').onclick = () => { n = 1; show(); $('#letter').showModal(); };
$('#prev').onclick = () => { n--; show(); };
$('#next').onclick = () => { n++; show(); };
$('#close').onclick = () => $('#letter').close();