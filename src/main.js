import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Edit this content when project repositories become public.
const projects = [
  { title: 'Cash Buddy', icon: 'wallet', description: 'I built an offline finance app with AES-GCM encryption and multiple vaults. It turns supported plain-language questions into reports.', tech: ['Vue 3', 'Capacitor', 'sql.js'], status: 'Maintained' },
  { title: 'Zentinel', icon: 'route', description: 'I led interns building a field staff tracker with self-hosted OSRM routing.', tech: ['OSRM', 'In-house routing'], status: 'Built by team' },
  { title: 'Zentry', icon: 'qr', description: 'I designed a QR pass entry system for visitors, hosts and guards. Interns are building it with my guidance.', tech: ['QR passes', 'Architecture'], status: 'In development' },
  { title: 'Z-ERP Mobile', icon: 'phone', description: "I built the mobile app on my own and now lead an education admissions edition with automatic call recording.", tech: ['Mobile', 'ERP'], status: 'In development' },
  { title: 'Emergency QR Generator', icon: 'cross', description: 'I built an Android app that makes helmet stickers with a QR code for emergency details. It works offline.', tech: ['Kotlin', 'Android'], status: 'Built solo' },
  { title: 'Zervos CRM', icon: 'database', description: 'I built the accounts and payroll journal engine. I redesigned its database in PostgreSQL and added Supabase row-level security.', tech: ['PostgreSQL', 'Supabase RLS'], status: 'Production' },
  { title: 'Automo ERP', icon: 'layers', description: 'I wrote the product and architecture plans. Then I set up the development environment.', tech: ['Architecture', 'Product planning'], status: 'Early stage' },
  { title: 'Supplier Portal', icon: 'window', description: 'I gathered requirements from five stakeholders and made wireframes for a client proposal.', tech: ['Discovery', 'Wireframes'], status: 'Proposal stage' },
  { title: 'Team delivery', icon: 'team', description: 'I lead five engineers and interns across about ten projects. I plan sprints, meet clients, review code and coordinate releases.', tech: ['Agile/Scrum', 'CI/CD', 'Docker', 'Dokploy'], status: 'Ongoing' }
];
const skillGroups = [
  ['Languages & frameworks', 'code', ['Python', 'FastAPI', 'JavaScript', 'Vue 3', 'React', 'Vite', 'Kotlin', 'SQL', 'C++', 'Bash']],
  ['Databases', 'database', ['PostgreSQL', 'Supabase RLS', 'SQLite', 'sql.js', 'MySQL', 'Schema design', 'Query optimization']],
  ['DevOps & infrastructure', 'server', ['Docker', 'Dokploy', 'CI/CD', 'Linux VPS', 'Reverse proxy', 'DNS/SSL', 'Git/GitHub', 'OSRM']],
  ['Mobile', 'mobile', ['Capacitor', 'Android', 'Native Kotlin', 'PWA']],
  ['Management', 'people', ['Project management', 'Team leadership', 'Agile/Scrum', 'Client discovery', 'Wireframing', 'Documentation']]
];
const hobbies = [
  ['Baking', 'oven'],
  ['Cycling', 'cycle'],
  ['Riding', 'ride'],
  ['Gaming', 'game'],
  ['Coding', 'code'],
  ['Cooking', 'cook'],
  ['Filming', 'film']
];
const projectIcons = {
  wallet: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M15 14h3"/>',
  route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h4a3 3 0 0 0 3-3V9a3 3 0 0 1 3-3"/>',
  qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v6h-6v-2"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M10 5h4M11 18.5h2"/>',
  cross: '<path d="M10 3H5a2 2 0 0 0-2 2v5M14 3h5a2 2 0 0 1 2 2v5M3 14v5a2 2 0 0 0 2 2h5M21 14v5a2 2 0 0 1-2 2h-5M12 8v8M8 12h8"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  window: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
  team: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-1a6 6 0 0 1 12 0v1M16 5.5a3 3 0 0 1 0 5.8M18 14a5 5 0 0 1 3 5v1"/>'
};
const hobbyIcons = {
  oven: '<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M8 7V4h8v3M8 11h8M8 15h.01M12 15h.01M16 15h.01"/>',
  cycle: '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="m6 17 4-7 5 7H6l4-5h6l2 5M12 7h2"/>',
  ride: '<circle cx="6" cy="17" r="2.5"/><circle cx="18" cy="17" r="2.5"/><path d="M8.5 17h5l-2-5h3l3.5 5M10 12l2-3h4l2 3M8 10h2"/>',
  game: '<path d="M8 9h8c3 0 5 2 6 6l1 3c.5 2-2 3-3 1l-2-3H8l-2 3c-1 2-3 1-3-1l1-4c1-3 2-5 4-5zM8 12v4M6 14h4M16 13h.01M19 15h.01"/>',
  code: '<path d="m9 7-5 5 5 5M15 7l5 5-5 5M14 5l-4 14"/>',
  cook: '<path d="M4 12h16l-2 8H6zM6 9c0-2 2-2 2-4M11 9c0-2 2-2 2-4M16 9c0-2 2-2 2-4"/>',
  film: '<rect x="4" y="8" width="13" height="10" rx="2"/><path d="m17 11 4-2v8l-4-2zM8 8l2-3h5l2 3"/>'
};
const skillIcons = {
  code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6"/>',
  mobile: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M10 5h4M11 18.5h2"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-1a6 6 0 0 1 12 0v1M16 5.5a3 3 0 0 1 0 5.8M18 14a5 5 0 0 1 3 5v1"/>'
};
const tags = items => '<div class="tags">' + items.map(item => '<span class="tag">' + item + '</span>').join('') + '</div>';
document.querySelector('#projects').innerHTML = projects.map(project =>
  '<article class="project-item" data-reveal><h3><svg class="project-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + projectIcons[project.icon] + '</svg>' + project.title + '</h3>' +
  '<p>' + project.description + '</p>' + tags(project.tech) +
  '<div class="project-meta"><span class="status">' + project.status + '</span>' +
  '<a class="project-link" href="https://github.com/polarvortex-018">GitHub <svg class="inline-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg></a></div></article>'
).join('');
const skillTabs = document.querySelector('#skill-tabs');
const skillPanel = document.querySelector('#skill-panel');
skillTabs.innerHTML = skillGroups.map(([name, icon], index) =>
  '<button class="skill-tab" id="skill-tab-' + index + '" type="button" role="tab" aria-selected="' + (index === 0) + '" aria-controls="skill-panel" tabindex="' + (index === 0 ? '0' : '-1') + '">' +
  '<svg class="skill-tab-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + skillIcons[icon] + '</svg>' +
  '<span>' + name + '</span><svg class="skill-tab-arrow" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>'
).join('');
const skillTabButtons = [...skillTabs.querySelectorAll('[role="tab"]')];
function showSkillGroup(index) {
  const [name, , items] = skillGroups[index];
  skillTabButtons.forEach((button, buttonIndex) => {
    const selected = buttonIndex === index;
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  skillPanel.setAttribute('aria-labelledby', skillTabButtons[index].id);
  skillPanel.innerHTML = '<div class="skill-panel-content"><p class="skill-kicker">Selected category</p><h3>' + name + '</h3><ul class="skill-values">' + items.map(item => '<li>' + item + '</li>').join('') + '</ul></div>';
}
skillTabButtons.forEach((button, index) => button.addEventListener('click', () => showSkillGroup(index)));
skillTabs.addEventListener('keydown', event => {
  const activeIndex = skillTabButtons.indexOf(document.activeElement);
  if (activeIndex < 0) return;
  let nextIndex;
  if (event.key === 'ArrowDown') nextIndex = (activeIndex + 1) % skillTabButtons.length;
  else if (event.key === 'ArrowUp') nextIndex = (activeIndex - 1 + skillTabButtons.length) % skillTabButtons.length;
  else if (event.key === 'Home') nextIndex = 0;
  else if (event.key === 'End') nextIndex = skillTabButtons.length - 1;
  else return;
  event.preventDefault();
  skillTabButtons[nextIndex].focus();
  showSkillGroup(nextIndex);
});
showSkillGroup(0);
document.querySelector('#hobbies').innerHTML = hobbies.map(([name, icon]) =>
  '<li class="hobby-item" data-reveal><svg class="hobby-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + hobbyIcons[icon] + '</svg><h3>' + name + '</h3></li>'
).join('');

const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) {
    menu.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  }
});
const notice = document.querySelector('#notice');
function showNotice(message) {
  document.querySelector('#notice-text').textContent = message;
  if (notice.showModal) notice.showModal();
  else window.alert(message);
}
document.querySelectorAll('[data-resume]').forEach(link => link.addEventListener('click', async event => {
  event.preventDefault();
  try {
    const response = await fetch(link.href, { method: 'HEAD' });
    if (!response.ok || !response.headers.get('content-type')?.includes('pdf')) throw new Error('Missing PDF');
    const download = document.createElement('a');
    download.href = link.href;
    download.download = 'resume-public.pdf';
    download.click();
  } catch {
    showNotice('The public resume PDF has not been added yet.');
  }
}));
document.querySelectorAll('[data-instagram]').forEach(link => link.addEventListener('click', event => {
  if (event.currentTarget.getAttribute('href').includes('[INSTAGRAM_HANDLE]')) {
    event.preventDefault();
    showNotice('[PLACEHOLDER] Add your Instagram handle to enable this link.');
  }
}));

gsap.registerPlugin(ScrollTrigger);
const roles = ['Project Manager', 'Full-Stack Developer', 'Stage Anchor', 'Leader', 'Conversationalist', 'Builder', 'Initiative Taker'];
const word = document.querySelector('.role-word');
const media = gsap.matchMedia();
media.add('(prefers-reduced-motion: no-preference)', () => {
  const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } });
  entrance.from('.hero-copy .eyebrow', { y: 8, opacity: .7, duration: .45 })
    .from('.hero-copy h1', { y: 16, opacity: .7, duration: .6 }, '-=.25')
    .from('.role-line, .hero-description', { y: 8, opacity: .75, duration: .4, stagger: .09 }, '-=.3')
    .from('.hero-actions .button', { y: 8, opacity: .75, duration: .35, stagger: .1 }, '-=.2')
    .from('.portrait-frame', { clipPath: 'inset(8% 0 0 0 round 50% 50% 12px 12px)', duration: .8 }, '-=.6');
  const cycle = gsap.matchMedia();
  cycle.add('(min-width: 1000px) and (min-height: 740px)', () => {
    let current = 0;
    const trigger = ScrollTrigger.create({
      trigger: '.hero-stage', start: 'top top', end: '+=650', pin: true,
      onUpdate: self => {
      const index = Math.min(roles.length - 1, Math.floor(self.progress * roles.length));
        if (index !== current) {
          current = index;
          word.textContent = roles[index];
          gsap.fromTo(word, { y: 6, opacity: .65 }, { y: 0, opacity: 1, duration: .22, overwrite: true });
        }
      }
    });
    return () => { trigger.kill(); word.textContent = roles[0]; };
  });
  cycle.add('(max-width: 999px), (max-height: 739px)', () => {
    let index = 0;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      index = (index + 1) % roles.length;
      word.textContent = roles[index];
      gsap.fromTo(word, { y: 4, opacity: .7 }, { y: 0, opacity: 1, duration: .3, overwrite: true });
    }, 3200);
    return () => { window.clearInterval(timer); word.textContent = roles[0]; };
  });
  const reveals = gsap.utils.toArray('[data-reveal]').map((element, index) =>
    gsap.fromTo(element, { y: 14, opacity: .75 }, {
      y: 0, opacity: 1, duration: .5, delay: element.classList.contains('project-item') ? (index % 3) * .08 : 0, ease: 'power2.out',
      scrollTrigger: { trigger: element, start: 'top 96%', once: true }
    })
  );
  const stageImage = document.querySelector('.stage-main img');
  const stageDrift = gsap.to(stageImage, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: '.stage-main', start: 'top bottom', end: 'bottom top', scrub: .6 } });
  const statElement = document.querySelector('.stat-number');
  const statValue = { number: 0 };
  const stat = gsap.to(statValue, {
    number: 10, duration: 1.2, ease: 'power1.out',
    onUpdate: () => { statElement.textContent = String(Math.round(statValue.number)); },
    scrollTrigger: { trigger: '.stage-stat', start: 'top 82%', once: true }
  });
  return () => { entrance.revert(); cycle.revert(); stageDrift.revert(); stat.revert(); reveals.forEach(tween => tween.revert()); };
});
// Desktop pointer movement stays on the frame and never affects reading order.
if (window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
  const frame = document.querySelector('.portrait-frame');
  frame.addEventListener('pointermove', event => {
    const rect = frame.getBoundingClientRect();
    gsap.to(frame, { x: (event.clientX - rect.left - rect.width / 2) * .025, y: (event.clientY - rect.top - rect.height / 2) * .025, duration: .4, overwrite: 'auto' });
  });
  frame.addEventListener('pointerleave', () => gsap.to(frame, { x: 0, y: 0, duration: .5 }));
}
