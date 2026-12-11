// Edit these details
const EMAIL = 'yourname@example.com';
const projects = [
  { type: 'web', title: 'Smart Campus Portal', text: 'Notices, timetables and event sign-ups for students in one place.', tools: 'HTML, CSS, JavaScript' },
  { type: 'design', title: 'FoodShare App', text: 'App design that connects surplus canteen food with nearby volunteers.', tools: 'Figma, prototyping' },
  { type: 'web', title: 'StudyStreak', text: 'A study planner with a focus timer and daily progress tracking.', tools: 'JavaScript, local storage' },
  { type: 'design', title: 'Easy Bus Tracker', text: 'A simple mobile interface showing live bus arrivals for commuters.', tools: 'Figma, user research' }
];

const $ = (s) => document.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

function render(filter = 'all') {
  $('#grid').innerHTML = projects.filter(p => filter === 'all' || p.type === filter)
    .map(p => `<article class="card"><h3>${p.title}</h3><p>${p.text}</p><small>${p.tools}</small></article>`).join('');
  if (!calm) document.querySelectorAll('.card').forEach(card => {
    card.onpointermove = (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    };
    card.onpointerleave = () => card.style.transform = '';
  });
}
render();

document.querySelectorAll('.filters button').forEach(b => b.onclick = () => {
  document.querySelector('.filters .on').classList.remove('on');
  b.classList.add('on');
  render(b.dataset.f);
});

const roles = ['web developer', 'UI/UX designer', 'CSE student'];
let r = 0, n = roles[0].length, step = -1;
function type() {
  n += step;
  $('#typed').textContent = roles[r].slice(0, n);
  let wait = step > 0 ? 100 : 50;
  if (n === roles[r].length) { step = -1; wait = 1600; }
  if (n === 0) { step = 1; r = (r + 1) % roles.length; }
  setTimeout(type, wait);
}
if (!calm) setTimeout(type, 1600);

document.documentElement.classList.add('js');
const watcher = new IntersectionObserver(list => list.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('show'); watcher.unobserve(e.target); }
}), { threshold: .1 });
document.querySelectorAll('.reveal').forEach(s => watcher.observe(s));

addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.width = (scrollY / max) * 100 + '%';
});

$('#theme').onclick = (e) => {
  const light = document.documentElement.classList.toggle('light');
  e.target.textContent = light ? 'Dark mode' : 'Light mode';
};

$('#form').onsubmit = (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Portfolio message from ' + d.get('name'))}&body=${encodeURIComponent(d.get('message'))}`;
};
$('#year').textContent = new Date().getFullYear();
