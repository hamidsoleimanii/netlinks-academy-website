const stages = [
  { title: 'Computer & Web Fundamentals', description: 'Explore how browsers, websites, and your code editor work together. Set up a workspace and make your first page.', topics: ['Computer basics', 'Browsers', 'VS Code'] },
  { title: 'HTML Foundations', description: 'Structure a page with semantic elements, links, images, and forms. Practice by writing a personal profile page.', topics: ['Elements', 'Forms', 'Semantic HTML'] },
  { title: 'CSS Styling', description: 'Style your pages with color, typography, spacing, Flexbox, and Grid. Turn your profile into a designed layout.', topics: ['Selectors', 'Flexbox', 'Grid'] },
  { title: 'Responsive Web Design', description: 'Adapt layouts to phones, tablets, and desktops using flexible sizing and media queries.', topics: ['Mobile first', 'Media queries', 'Flexible layouts'] },
  { title: 'JavaScript Fundamentals', description: 'Use variables, conditions, loops, and events to add interactive behavior to a page.', topics: ['Variables', 'Conditionals', 'Loops', 'Events'] },
  { title: 'Frontend Mini Projects', description: 'Combine HTML, CSS, and JavaScript to build a portfolio and a product landing page.', topics: ['Landing page', 'Portfolio', 'Interaction'] },
  { title: 'Tools & Deployment', description: 'Organize your work with Git, share projects on GitHub, and publish a website for others to visit.', topics: ['Git', 'GitHub', 'Deployment'] },
  { title: 'Portfolio & Next Steps', description: 'Polish your projects, write about your process, and prepare a portfolio to share with employers or clients.', topics: ['Portfolio', 'Project review', 'Presentation'] }
];

const storageKey = 'netlinks-academy-progress';
let completed = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(saved)) completed = new Set(saved.filter(n => Number.isInteger(n) && n >= 0 && n < stages.length));
} catch { /* The roadmap still works when storage is unavailable. */ }

const stageList = document.querySelector('#stages');
stageList.innerHTML = stages.map((stage, index) => `
  <details class="stage" id="stage-${index + 1}">
    <summary>
      <span class="stage-num">${String(index + 1).padStart(2, '0')}</span>
      <span class="stage-title">${stage.title}</span>
      <span class="stage-arrow" aria-hidden="true">+</span>
    </summary>
    <div class="stage-content">
      <p>${stage.description}</p>
      <div class="tags">${stage.topics.map(topic => `<span>${topic}</span>`).join('')}</div>
      <button class="complete-button" type="button" data-stage="${index}" aria-pressed="false">Mark complete</button>
    </div>
  </details>
`).join('');

function updateProgress() {
  document.querySelector('#progress-count').textContent = `${completed.size} of ${stages.length}`;
  document.querySelector('#progress-fill').style.width = `${completed.size / stages.length * 100}%`;
  document.querySelector('.progress-track').setAttribute('aria-valuenow', String(completed.size));
  document.querySelectorAll('.complete-button').forEach(button => {
    const done = completed.has(Number(button.dataset.stage));
    button.setAttribute('aria-pressed', String(done));
    button.textContent = done ? '✓ Completed' : 'Mark complete';
  });
}

stageList.addEventListener('click', event => {
  const button = event.target.closest('.complete-button');
  if (!button) return;
  const index = Number(button.dataset.stage);
  if (completed.has(index)) completed.delete(index);
  else completed.add(index);
  try { localStorage.setItem(storageKey, JSON.stringify([...completed])); } catch { /* Keep progress for this visit. */ }
  updateProgress();
});
updateProgress();

const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
window.matchMedia('(min-width: 701px)').addEventListener('change', closeMenu);

document.querySelector('#plan-form').addEventListener('submit', event => {
  event.preventDefault();
  const focus = document.querySelector('#focus').value;
  const suggested = focus === 'HTML and CSS' ? 1 : focus === 'JavaScript' ? 4 : 0;
  const result = document.querySelector('#plan-result');
  result.replaceChildren(document.createTextNode(`Your plan starts with ${stages[suggested].title}. `));
  const link = document.createElement('a');
  link.href = `#stage-${suggested + 1}`;
  link.textContent = 'Open this stage →';
  link.addEventListener('click', () => {
    document.querySelector(`#stage-${suggested + 1}`).open = true;
  });
  result.append(link);
});
