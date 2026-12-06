const articles = [...document.querySelectorAll('.publication')];
const filters = [...document.querySelectorAll('.tag-btn')];
for (const button of filters) {
  const tag = button.dataset.tag;
  const count = articles.filter(article => tag === 'all' || article.dataset.tags.split(',').includes(tag)).length;
  const badge = document.createElement('span');
  badge.className = 'tag-count';
  badge.textContent = count;
  button.append(badge);
  button.addEventListener('click', () => {
    for (const item of filters) {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    }
    for (const article of articles) article.hidden = tag !== 'all' && !article.dataset.tags.split(',').includes(tag);
    document.getElementById('filter-status').textContent = `${count} publication${count === 1 ? '' : 's'} · ${button.firstChild.textContent.trim()}`;
  });
}
document.getElementById('filter-status').textContent = `${articles.length} publications · All`;

function updateAuthorToggles() {
  for (const article of articles) {
    if (article.hidden) continue;
    const authors = article.querySelector('.publication-authors');
    const button = article.querySelector('.author-toggle');
    const overflow = authors.scrollHeight > authors.clientHeight + 1;
    button.classList.toggle('visible', overflow || authors.classList.contains('expanded'));
  }
}
for (const button of document.querySelectorAll('.author-toggle')) {
  button.addEventListener('click', () => {
    const expanded = document.getElementById(button.getAttribute('aria-controls')).classList.toggle('expanded');
    button.setAttribute('aria-expanded', String(expanded));
    button.textContent = expanded ? 'Show fewer authors' : 'Show all authors';
  });
}
updateAuthorToggles();
document.fonts.ready.then(updateAuthorToggles);
window.addEventListener('resize', updateAuthorToggles, {passive:true});
document.getElementById('tagFilter').addEventListener('click', updateAuthorToggles);

let toastTimeout;
document.getElementById('copy-bio').addEventListener('click', async () => {
  const bio = document.getElementById('bio').textContent.replace(/\s+/g, ' ').trim();
  const toast = document.getElementById('toast');
  try {
    await navigator.clipboard.writeText(`Junzhe Li (李俊哲). ${bio}`);
    toast.textContent = 'Bio copied';
  } catch {
    toast.textContent = 'Select the introduction to copy it.';
  }
  clearTimeout(toastTimeout);
  toast.classList.add('show');
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2400);
});

const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => backToTop.classList.toggle('visible', window.scrollY > 500), {passive:true});
backToTop.addEventListener('click', () => window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'}));
if ('IntersectionObserver' in window) {
  const links = [...document.querySelectorAll('.section-drip-nav a')];
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      for (const link of links) {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current','true');
        else link.removeAttribute('aria-current');
      }
    }
  }, {rootMargin:'-5% 0px -65% 0px'});
  for (const section of document.querySelectorAll('.page-section')) observer.observe(section);
}
