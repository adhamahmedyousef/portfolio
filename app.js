(() => {
  'use strict';
  const data = window.PORTFOLIO;
  const main = document.getElementById('main');
  const designs = ['studio', 'index', 'gallery'];
  const state = {design: 'studio', originalFilter: 'all', target: 16, step: 0};
  let leetcodeMediaSnapshot = null;
  let leetcodeMediaRequest = 0;
  const values = [2, 5, 8, 12, 16, 23, 31];
  const homeTitle = () => 'Eng.Adham<br>Ahmed';
  const paths = {
    arrow: '<path d="m9 5 7 7-7 7"/>',
    right: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
    back: '<path d="M20 12H5m6-6-6 6 6 6"/>',
    code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-15-2 20"/>',
    layers: '<path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3m6 0h4"/>',
    graph: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7 6h10M6 8l5 8m7-8-5 8"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
    link: '<path d="m10 13 4-4m-5 7-2 2a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 0 2-2a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0"/>',
    trophy: '<path d="M8 3h8v5a4 4 0 0 1-8 0V3Zm4 9v7m-4 2h8M8 5H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4"/>',
    download: '<path d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v3h14v-3"/>'
  };
  const socialPaths = {github:'<path d="M9 19c-4 1-4-2-6-3m12 6v-4a3 3 0 0 0-1-2c3 0 6-2 6-6a5 5 0 0 0-1-3c0-1 0-3-1-4-2 0-3 1-3 1a12 12 0 0 0-6 0S7 3 5 3c-1 1-1 3-1 4a5 5 0 0 0-1 3c0 4 3 6 6 6a3 3 0 0 0-1 2v4"/>',linkedin:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7m0-10v.1M12 17v-7m0 3a3 3 0 0 1 6 0v4"/>',leetcode:'<path d="m14 3-8 8a5 5 0 0 0 0 7l3 3m-2-12 4-4 7 7m-8 5h11"/>',star:'<path d="m12 3 3 6 6 1-4 4 1 7-6-3-6 3 1-7-4-4 6-1Z"/>'};
  Object.assign(paths,socialPaths,{hackerrank:'<path d="m12 2 9 5v10l-9 5-9-5V7l9-5ZM9 7v10m6-10v10m-6-5h6"/>'});
  const icon = (name) => name === 'leetcode' || name === 'codeforces' || name === 'hackerrank' ? `<img class="brand-icon brand-icon--${name}" src="assets/${name}.svg" alt="" aria-hidden="true">` : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.code}</svg>`;
  const e = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const safeUrl = value => typeof value === 'string' && (/^https:\/\//i.test(value) || /^assets\/[a-zA-Z0-9_./-]+$/.test(value)) ? e(value) : '';
  const tags = items => `<div class="tag-list">${items.map(item => `<span>${e(item)}</span>`).join('')}</div>`;
  const external = (url, label, className='text-link') => safeUrl(url) ? `<a class="${className}" href="${safeUrl(url)}" target="_blank" rel="noopener noreferrer">${e(label)}${icon('arrow')}</a>` : '';
  const pending = (label = 'Awaiting profile details') => `<span class="pending-badge">${e(label)}</span>`;
  const heading = (title, description='', action='') => `<div class="section-heading"><div><h2>${title}</h2>${description ? `<p>${description}</p>` : ''}</div>${action}</div>`;
  const routeLink = (route, label, cls='text-link') => `<a class="${cls}" href="#/${route}">${label}${icon('right')}</a>`;
  const pageHeader = (label,title,description) => `<header class="page-header"><div class="eyebrow">${label}</div><h1>${title}</h1><p>${description}</p></header>`;

  const lc = data.cp.profiles.find(p=>p.platform==='LeetCode');
  const cf = data.cp.profiles.find(p=>p.platform==='Codeforces');
  const num = n => n == null ? 'Not listed' : new Intl.NumberFormat('en-US').format(n);
  const socialItems = () => [{name:'GitHub',url:data.profile.github,icon:'github'},{name:'LeetCode',url:lc.url,icon:'leetcode'},{name:'Codeforces',url:cf.url,icon:'codeforces'},{name:'HackerRank',url:data.cp.hackerrank.url,icon:'hackerrank'}];
  const socials = (compact=false) => `<div class="social-links ${compact?'is-compact':''}" aria-label="Social and contact links">${socialItems().map(x=>`<a href="${e(x.url)}" ${x.icon==='mail'?'':'target="_blank" rel="noopener noreferrer"'} aria-label="${x.name}" title="${x.name}">${icon(x.icon)}${compact?'':`<span>${x.name}</span>`}</a>`).join('')}</div>`;
  const cvDownloadLink = () => '';
  const recordMetric = (value,label,detail='') => `<div class="record-metric"><strong>${value}</strong><span>${label}</span>${detail?`<small>${detail}</small>`:''}</div>`;

  function projectVisual(p, detail=false) {
    if(p.id==='voidhub')return `<div class="project-visual"><img class="project-image landing-image" src="assets/work/voidhub-landing-live.jpg" alt="VoidHub public landing page" width="1280" height="720"></div>`;
    if(detail&&p.image)return `<div class="project-visual"><img class="project-image" src="${safeUrl(p.image)}" alt="${e(p.name)} product presentation" width="1280" height="800"></div>`;
    let art='';
    if(p.id==='voidhub')art=`<div class="scene-title"><img src="assets/voidhub.png" alt="" width="52" height="52"><span>VoidHub</span></div><div class="scene-pillars"><span>Compete</span><span>Practice</span><span>Replay</span></div><div class="scene-caption">Competitive programming platform</div>`;
    else if(p.id==='leetcase')art=`<div class="scene-label">Testcase formatting preview</div><div class="format-before">nums = [2, 7, 11, 15]</div><div class="format-divider"></div><div class="format-after"><span>vector&lt;int&gt;</span> nums = {2, 7, 11, 15};</div><div class="scene-caption">C++ / Java / Python</div>`;
    else if(p.id==='local-leet')art=`<div class="local-lettermark">Local-Leet<span>++</span></div><div class="local-lanes"><div>Global ranking<small>Worldwide</small></div><div>Country ranking<small>A local perspective</small></div></div><div class="scene-caption">Country contest rankings on LeetCode</div>`;
    else if(p.id==='ecpc-analytics')art=`<div class="scene-label">ECPC Analytics</div><div class="analytics-modules"><span>${icon('graph')}Topics</span><span>${icon('layers')}Difficulty</span><span>${icon('terminal')}Contest history</span></div><div class="scene-caption">Search. Compare. Explore.</div>`;
    else art=`<div class="complexity-symbol">O(n log n)</div><div class="format-divider"></div><div class="scene-caption">C++ time & space complexity</div><div class="scene-label">Offline analysis / VS Code & Kiro</div>`;
    return `<div class="project-visual ${p.id}-visual"><div class="product-scene">${art}</div></div>`;
  }

  function voidHubPreview(p) {
    const views = [
      ['Overview', p.gallery[0][0], 'VoidHub public landing page'],
      ['Partnerships', p.gallery[1][0], 'ICPC MNU Community and ICPC Mansoura partnerships'],
      ['Live duels', 'assets/work/voidhub-duels.jpg', 'Choosing a match format and problem source'],
      ['Contest replay', 'assets/work/voidhub-replay.jpg', 'Historical standings with university qualification places']
    ];
    return `<article class="platform-spotlight">
      <div class="platform-copy">
        <p class="eyebrow">Founder · Competitive programming</p>
        <h3><a href="#/work/voidhub">${e(p.name)}</a></h3>
        <p>Race a friend to the first accepted solution or replay a past ECPC round against the original teams.</p>
        <p class="platform-impact">Over <strong>100,000 pageviews</strong> in its first few months. Chosen by <strong>ICPC Mansoura</strong> to host its Level 0 final.</p>
        <p class="work-technologies">${p.stack.map(e).join(' · ')}</p>
        <div class="work-actions"><a href="#/work/voidhub">Project story</a>${external(p.url,'Visit VoidHub')}</div>
      </div>
      <div class="platform-preview">
        <a href="#/work/voidhub"><img src="${views[0][1]}" alt="${views[0][2]}" width="1264" height="720"></a>
        <div role="group" aria-label="VoidHub screenshots">${views.map(([name,src,alt],index) =>
          `<button type="button" data-platform-view="${src}" data-caption="${e(alt)}" aria-pressed="${index === 0}">${name}</button>`).join('')}</div>
      </div>
    </article>`;
  }

  function projectCard(p) {
    if (p.id === 'voidhub') return voidHubPreview(p);
    const destination = p.video ? 'Try the demo' : p.category === 'extension' ? 'Chrome Web Store' : 'GitHub repository';
    return `<article class="work-entry">
      ${projectImage(p)}
      <div class="work-entry-copy">
        <h3><a href="#/work/${e(p.id)}">${e(p.name)}</a></h3>
        <p class="work-description">${e(p.description)}</p>
        <p class="work-technologies">${p.stack.map(e).join(' · ')}</p>
        <div class="work-actions"><a href="#/work/${e(p.id)}">Project details</a>${external(p.url,destination)}</div>
      </div>
    </article>`;
  }



  function projectImage(p) {
    const images={voidhub:'assets/work/voidhub-landing-live.jpg','ecpc-analytics':'assets/ecpc-dashboard.png',leetcase:'assets/leetcase.png','local-leet':p.image,complexity:'assets/complexity-icon.png'};
    return `<a aria-label="Explore ${e(p.name)}" class="work-image ${p.id==='complexity'?'icon-preview':''}" href="#/work/${p.id}"><img src="${images[p.id] || p.image}" alt="${e(p.name)} project preview" loading="lazy"></a>`;
  }
  function home() {
    return `<div class="content-width resume-home"><section class="resume-intro home-intro"><div><div class="eyebrow">Software engineer / Robotics student</div><h1>Eng.Adham<br>Ahmed</h1><p class="resume-lead">SWE and Student Robotics Engineer focused on web platforms, developer tools, and competitive programming.</p>${socials()}<div class="button-row">${routeLink('work','Projects','btn')}${routeLink('experience','Experience','btn btn-secondary')}${routeLink('about','About','btn btn-secondary')}${routeLink('cp','Competitive programming','btn btn-secondary')}${routeLink('teaching','Teaching','btn btn-secondary')}${cvDownloadLink()}</div></div></section></div>`;
  }
  const workCategories = new Map([
    ['platform', 'Platforms'],
    ['extension', 'Extensions'],
    ['tool', 'Developer tools']
  ]);

  function work(category) {
    const title = workCategories.get(category);
    if (title) {
      const projects = data.projects.filter(project => project.category === category);
      return `<div class="content-width work-page">
        <header class="work-heading"><a class="back-link" href="#/work">${icon('back')}All categories</a><h1>${title}</h1></header>
        <div class="work-collection work-${category}">${projects.map(projectCard).join('')}</div>
      </div>`;
    }
    const links = Array.from(workCategories, ([id, name]) => {
      const count = data.projects.filter(project => project.category === id).length;
      return `<a href="#/work?category=${id}"><strong>${name}</strong><span>${count} ${count === 1 ? 'project' : 'projects'}</span></a>`;
    }).join('');
    return `<div class="content-width work-page">
      <header class="work-heading"><div class="eyebrow">Eng.Adham Ahmed / Portfolio</div><h1>Selected work</h1></header>
      <nav class="work-directory" aria-label="Project categories">${links}</nav>
    </div>`;
  }
  function projectLanguages(languages, repository) {
    if (!languages) return '';
    const bar = languages.map(([, percent, color]) =>
      `<span style="width:${percent}%;background:${color}"></span>`).join('');
    const links = languages.map(([name, percent, color]) => {
      const query = name === 'Other' ? name : name.toLowerCase();
      const url = repository + '/search?l=' + encodeURIComponent(query);
      return `<li><a href="${safeUrl(url)}" target="_blank" rel="noopener noreferrer"><i style="background:${color}"></i>${e(name)} <span>${percent < 0.1 ? '&lt;0.1' : percent}%</span></a></li>`;
    }).join('');
    return `<section class="story-languages"><h2>Repository languages</h2><div class="language-bar" aria-hidden="true">${bar}</div><ul>${links}</ul></section>`;
  }

  function caseStudy(id) {
    const p = data.projects.find(item => item.id === id);
    if (!p) return notFound();
    const [intro, ...paragraphs] = p.story;
    const thumbnails = p.gallery.map(([src, caption]) => `
      <button type="button" class="story-thumb" data-story-image aria-label="Enlarge: ${e(caption)}">
        <img src="${safeUrl(src)}" alt="" loading="lazy"><span>${e(caption)}</span>
      </button>`);
    const links = p.id === 'complexity' ? external('https://marketplace.visualstudio.com/items?itemName=VoidHub.voidhub-time-complexity-calculator','Visual Studio Marketplace') : '';
    return `<article class="content-width project-story">
      <a class="back-link" href="#/work?category=${p.category}">${icon('back')}${workCategories.get(p.category)}</a>
      <div class="story-columns${p.features ? ' feature-layout' : ''}">
        <div class="story-body story-intro">
          <header><div class="eyebrow">${p.id === 'voidhub' ? 'Founder · Personal project' : e(p.kind)}</div><h1>${e(p.name)}</h1></header>
          <p>${e(intro)}</p>
        </div>
        ${(p.features || []).map((feature, index) => `
          <section class="story-feature">
            <div class="story-body"><h2>${e(feature.title)}</h2><p>${e(feature.text)}</p></div>
            <div class="story-gallery paired-gallery">${thumbnails.slice(index * 2, index * 2 + 2).join('')}</div>
          </section>`).join('')}
        <div class="story-body story-ending">
          ${paragraphs.map(text => `<p>${e(text)}</p>`).join('')}
          <div class="work-actions">${external(p.url,p.video?'Try the demo':p.id==='voidhub'?'Visit VoidHub':p.category==='extension'?'Chrome Web Store':'GitHub repository')}${p.repo && p.repo!==p.url ? external(p.repo,'Source code') : ''}${links}</div>
        </div>
        <aside class="story-notes" aria-label="Project details">
          ${p.clips ? p.clips.map(([label,seconds,file])=>`<section style="margin-bottom:24px"><h2>${e(label)} &middot; ${seconds}s</h2><video controls playsinline preload="none" style="width:100%;display:block;border-radius:12px" poster="assets/work/${file}.jpg" src="assets/work/${file}.mp4" aria-label="${e(label)}"></video></section>`).join('') : p.video ? `<h2>Watch the demo &middot; 39s</h2><video controls playsinline preload="none" style="display:block;width:100%;border-radius:12px" poster="${p.image}" src="${p.video}" aria-label="VOLT bundle builder silent walkthrough"></video>` : p.features ? '' :
            `<h2>Project gallery</h2><div class="story-gallery${p.id === 'voidhub' ? ' voidhub-gallery' : ''}">${thumbnails.join('')}</div>`}

          ${projectLanguages(p.languages, p.languageRepository || p.repo)}
          <h2>Technology</h2><p>${p.stack.map(e).join(' · ')}</p>
          ${p.partnerships ? `<h2>Partnerships</h2><div class="work-actions">${p.partnerships.map(([label,url])=>external(url,label)).join('')}</div>` : ''}
        </aside>
      </div>
      ${storyViewer()}
    </article>`;
  }
  function showAchievement(slot) {
      const dialog=document.querySelector('.achievement-preview');if(!dialog)return;
      dialog.dataset.activeId = slot.dataset.achievementId;
      const records={
        'ecpc-2026':{eyebrow:'ECPC 2026 · Day 4 Qualifications',title:'ECPC 2026 Finalist',description:'Qualified for the Egyptian Collegiate Programming Contest Final with Twinsszi plus plus. The certificate records 57th place among 355 teams; the LinkedIn post notes 3rd place at the university level.',image:'assets/ecpc-2026-certificate.jpg',alt:'ECPC 2026 Day 4 Certificate of Achievement awarded to Adham Ahmed Yousef, recording Fifty-seventh Place.',links:[['Open ICPC certificate PDF','assets/icpc-ecpc-2026-day4-individual.pdf'],['Open LinkedIn post','https://lnkd.in/p/eZZpxnsg']]},
        'metacoder-2026':{eyebrow:'MetaCoder 2 · 2026 · University-wide',title:'MetaCoder 2 · 2026 · First Place',description:'First place across the university with Twinsszi++. The faculty announcement lists the team as PlusPlusTwinsszi and records more than 60 participating teams.',image:'assets/metacoder-2026-first-place.jpg',alt:'Official MetaCoder 2 2026 first-place photo for PlusPlusTwinsszi, with the team and the first-place award banner.',links:[['Open faculty announcement','https://www.facebook.com/permalink.php?story_fbid=pfbid0UTbt2Zc9XmqqmfFp9PkGkjiYxMeskXrzNyZ99VQVos8Ah5TdyCybuTsCnyymA69Ul&id=61559504129637'],['MetaCoder website','https://www.meta-coder.dev/']]},
        'codeforces-profile':{eyebrow:'CODEFORCES PROFILE · NOV 5, 2026',title:'Codeforces · Problems & Rating',description:'The live Codeforces profile shows 654 problems solved all-time. Current rating is 1,290, with a maximum rating of 1,491 and a peak rank of Specialist.',facts:[{value:'654',label:'problems solved'},{value:'1,491',label:'maximum rating'},{value:'1,290',label:'current rating'},{value:'Specialist',label:'peak rank'}],links:[['Open Codeforces profile','https://codeforces.com/profile/AdhamAfterMidnight']]},
        'leetcode-stats':leetCodeRecord('leetcode-stats'),
        'leetcode-media':{eyebrow:'LEETCODE PROFILE',title:'LeetCode Media · Community Stats',description:'Public LeetCode community metrics, recorded on December 18, 2026.',liveMedia:true,links:[['Open LeetCode profile','https://leetcode.com/u/Adham0X1Star/']]},
        'hackerrank-python':{eyebrow:'HACKERRANK · PYTHON PRACTICE · NOV 5, 2026',title:'HackerRank · Python · Rank #1',description:'Ranked #1 on HackerRank’s Python practice track, with all 115 challenges solved and 2,305 points. The profile badge is at Gold level.',facts:[{value:'#1',label:'global rank'},{value:'115 / 115',label:'challenges solved'},{value:'2,305',label:'practice points'}],links:[['Open Python practice profile','https://www.hackerrank.com/domains/python?filters%5Bstatus%5D%5B%5D=unsolved&badge_type=python'],['Open HackerRank profile','https://www.hackerrank.com/profile/Adham0X1Star']]},
        'hackerrank-problem-solving':{eyebrow:'HACKERRANK · EGYPT COUNTRY FILTER · NOV 5, 2026',title:'HackerRank · Problem Solving · Egypt #43',description:'The HackerRank Algorithms practice leaderboard with Egypt selected shows Adham0X1Star at #43. The Problem Solving profile separately shows 95 of 563 challenges solved and 3,630.23 points; the filtered leaderboard score is 3,455.23 for its Algorithms practice track.',facts:[{value:'#43',label:'Egypt rank'},{value:'95 / 563',label:'challenges solved'},{value:'3,630.23',label:'Problem Solving points'}],links:[['Open Egypt-filtered leaderboard','https://www.hackerrank.com/leaderboard?filter=Egypt&filter_on=country&page=1&track=algorithms&type=practice'],['Open HackerRank profile','https://www.hackerrank.com/profile/Adham0X1Star']]},
        'hackerrank-gold-badges':{eyebrow:'HACKERRANK PROFILE · NOV 6, 2026',title:'HackerRank · Gold Badge Collection',description:'Seven badges currently shown at Gold level on the public profile.',badgeLabel:'HackerRank Gold badges',medals:[['Problem Solving','assets/badges/hackerrank-gold-problem-solving.svg?v=labels-3'],['C++','assets/badges/hackerrank-gold-cpp.svg?v=labels-3'],['Python','assets/badges/hackerrank-gold-python.svg?v=labels-3'],['30 Days of Code','assets/badges/hackerrank-gold-days-of-code.svg?v=labels-3'],['10 Days of Statistics','assets/badges/hackerrank-gold-days-of-statistics.svg?v=labels-3'],['SQL','assets/badges/hackerrank-gold-sql.svg?v=labels-3'],['C','assets/badges/hackerrank-gold-c.svg?v=labels-3']],links:[['Open HackerRank profile','https://www.hackerrank.com/profile/Adham0X1Star']]},
        'icpc-ecpc-2026-team':{eyebrow:'ICPC TEAM CERTIFICATE · 15 AUGUST 2026',title:'2026 ECPC Qualifications · Day 4 · Team Certificate',description:'Team Certificate of Achievement for Twinsszi++ at the 2026 ECPC Qualifications Day 4. The certificate records 57th place.',image:'assets/icpc-ecpc-2026-day4-team.png',alt:'2026 ICPC ECPC Qualifications Day 4 team certificate, recording Fifty-seventh Place for Twinsszi plus plus.',links:[['Open team certificate PDF','assets/icpc-ecpc-2026-day4-team.pdf']]},
        'icpc-egyptian-2026-individual':{eyebrow:'ICPC CERTIFICATE · 23 AUGUST 2026',title:'2026 ICPC Egyptian CPC · Honorable Mention',description:'Individual certificate awarded to Adham Ahmed Yousef with an Honorable Mention in the 2026 ICPC Egyptian Collegiate Programming Contest.',image:'assets/icpc-egyptian-cpc-2026-individual.png',alt:'2026 ICPC Egyptian Collegiate Programming Contest certificate awarded to Adham Ahmed Yousef with an Honorable Mention.',links:[['Open individual certificate PDF','assets/icpc-egyptian-cpc-2026-individual.pdf']]},
        'icpc-egyptian-2026-team':{eyebrow:'ICPC TEAM CERTIFICATE · 23 AUGUST 2026',title:'2026 ICPC Egyptian CPC · Team Certificate',description:'Team Certificate of Achievement for Twinsszi++ in the 2026 ICPC Egyptian Collegiate Programming Contest. The team received an Honorable Mention.',image:'assets/icpc-egyptian-cpc-2026-team.png',alt:'2026 ICPC Egyptian Collegiate Programming Contest team certificate for Twinsszi plus plus, awarded an Honorable Mention.',links:[['Open team certificate PDF','assets/icpc-egyptian-cpc-2026-team.pdf']]},
        'icpc-acpc-kickoff-2025':{eyebrow:'ICPC CERTIFICATE · 25–26 APRIL 2025',title:'2025 ICPC ACPC Kickoff · Honorable Mention',description:'Individual certificate for the 2025 ICPC ACPC Kickoff Online Individual Contest, awarded to Adham Ahmed Yousef with an Honorable Mention.',image:'assets/icpc-acpc-kickoff-placement.png',alt:'ICPC certificate awarded to Adham Ahmed Yousef with an Honorable Mention at the 2025 ACPC Kickoff Online Individual Contest.',links:[['Open certificate PDF','assets/icpc-acpc-kickoff-2025.pdf']]},
        'icpc-ecpc-2025-individual':{eyebrow:'ICPC CERTIFICATE · 3 AUGUST 2025',title:'2025 ICPC ECPC Qualifications · Day 4',description:'Finished 5th among university teams in the 2025 ECPC Qualifications Day 4. The individual ICPC certificate records 96th place overall.',image:'assets/icpc-ecpc-day4-individual-placement.png',alt:'2025 ICPC ECPC Qualifications Day 4 individual certificate. Adham Ahmed Yousef placed 5th at the university level and 96th overall.',links:[['Open individual certificate PDF','assets/icpc-ecpc-2025-day4-individual.pdf']]},
        'icpc-ecpc-2025-team':{eyebrow:'ICPC TEAM CERTIFICATE · 3 AUGUST 2025',title:'2025 ECPC Qualifications · Team Certificate',description:'Team Certificate of Achievement for Fasa7 al Se7lya at the 2025 ECPC Qualifications Day 4. The team placed 5th at the university level; the certificate records 96th place overall.',image:'assets/icpc-ecpc-2025-day4-team.png',alt:'2025 ICPC ECPC Qualifications Day 4 team certificate. Fasa7 al Se7lya placed 5th at the university level and 96th overall.',links:[['Open team certificate PDF','assets/icpc-ecpc-2025-day4-team.pdf']]},
        'hackerrank-cert-problem-solving':{eyebrow:'HACKERRANK CERTIFICATES',title:'HackerRank · Problem Solving · 2 Certificates',description:'Two Problem Solving certificates, Basic and Intermediate, issued to Adham0X1Star.',facts:[{value:'2',label:'certificates'},{value:'Basic + Intermediate',label:'levels'}],links:[['Verify Problem Solving (Basic)','https://www.hackerrank.com/certificates/c92ad18a01b4'],['Verify Problem Solving (Intermediate)','https://www.hackerrank.com/certificates/743fa98b1bd1']]},
        'hackerrank-cert-python':{eyebrow:'HACKERRANK CERTIFICATE',title:'HackerRank · Python (Basic)',description:'Python (Basic) certificate issued to Adham0X1Star.',facts:[{value:'Basic',label:'certificate level'}],links:[['Verify Python (Basic)','https://www.hackerrank.com/certificates/7cfa8badcba1']]},
        'hackerrank-cert-swe-roles':{eyebrow:'HACKERRANK CERTIFICATES',title:'HackerRank · Software Engineer Role Certificates',description:'Two HackerRank role certificates: Software Engineer and Software Engineer Intern.',facts:[{value:'2',label:'role certificates'}],links:[['Verify Software Engineer Role','https://www.hackerrank.com/certificates/5dc0805d082a'],['Verify Software Engineer Intern Role','https://www.hackerrank.com/certificates/202a55461b23']]},
        'hackerrank-cert-rest-api':{eyebrow:'HACKERRANK CERTIFICATE',title:'HackerRank · REST API (Intermediate)',description:'REST API (Intermediate) certificate issued to Adham0X1Star.',facts:[{value:'Intermediate',label:'certificate level'}],links:[['Verify REST API (Intermediate)','https://www.hackerrank.com/certificates/f9232a3ec567']]},
        'hackerrank-cert-sql':{eyebrow:'HACKERRANK CERTIFICATES',title:'HackerRank · SQL · 2 Certificates',description:'Two SQL certificates, Basic and Intermediate, issued to Adham0X1Star.',facts:[{value:'2',label:'certificates'},{value:'Basic + Intermediate',label:'levels'}],links:[['Verify SQL (Basic)','https://www.hackerrank.com/certificates/09219cc5f5d1'],['Verify SQL (Intermediate)','https://www.hackerrank.com/certificates/50b07812484e']]},
        'hackerrank-cert-java':{eyebrow:'HACKERRANK CERTIFICATE',title:'HackerRank · Java (Basic)',description:'Java (Basic) certificate issued to Adham0X1Star.',facts:[{value:'Basic',label:'certificate level'}],links:[['Verify Java (Basic)','https://www.hackerrank.com/certificates/343531752976']]},
        'leetcode-badges':{eyebrow:'LEETCODE PROFILE · NOV 5, 2026',title:'LeetCode · Badge Collection',description:'The profile lists 40 badges, including the 365 Days, 500 Days, and Annual Badge 2026 milestones. The activity panel shows a 366-day maximum streak.',facts:[{value:'40',label:'profile badges'},{value:'366',label:'day max streak'}],medals:[['365 Days','assets/badges/leetcode-0.png'],['500 Days','assets/badges/leetcode-1.png'],['Annual 2026','assets/badges/leetcode-2.png']],links:[['Open LeetCode profile','https://leetcode.com/u/Adham0X1Star/']]},
        'leetcode-contests':leetCodeRecord('leetcode-contests'),
      };
      Object.assign(records,{
        'leetcode-contribution':{eyebrow:'LEETCODE · ACCEPTED CONTRIBUTION',title:'LeetCode · Accepted Contribution',description:'A missing-testcase report for Rank Teams by Votes was accepted and earned 100 LeetCoins.',facts:[{value:'100',label:'LeetCoins awarded'},{value:'Accepted',label:'Rank Teams by Votes report'}],links:[['View accepted report','https://github.com/LeetCode-Feedback/LeetCode-Feedback/issues/33891'],['Open LeetCode profile','https://leetcode.com/u/Adham0X1Star/']]},
        'metacoder-2025':{eyebrow:'METACODER · 2025 RESULT',title:'MetaCoder 2025 · 4th Place',description:'Placed 4th in MetaCoder 2025.',facts:[{value:'4th',label:'place'},{value:'2025',label:'MetaCoder'}],links:[['MetaCoder website','https://www.meta-coder.dev/']]},
        'voidhub-problem-contribution':{eyebrow:'VOIDHUB · PROBLEM CONTRIBUTIONS',title:'VoidHub · 20+ Problems',description:'More than 20 problems on VoidHub, including two original problems authored for the platform.',facts:[{value:'+20',label:'problems on VoidHub'},{value:'2',label:'originals authored'}],links:[['Explore VoidHub problems','https://voidhub.co/problems?collection=voidhub'],['Visit VoidHub','https://voidhub.co/']]}
      });
      const sourceRecord=records[slot.dataset.achievementId];
      const record=sourceRecord?.liveMedia?{...sourceRecord,facts:leetcodeMediaSnapshot?.fetchedAt?[
        {value:num(leetcodeMediaSnapshot.views),label:'profile views'},
        {value:num(leetcodeMediaSnapshot.solutions),label:'solutions'},
        {value:num(leetcodeMediaSnapshot.discussions),label:'categorized Discuss posts'},
        {value:num(leetcodeMediaSnapshot.reputation),label:'reputation'}
      ]:[{value:'Unavailable',label:'live profile data'}],description:leetcodeMediaSnapshot?.fetchedAt?`Recorded counts from LeetCode’s public profile, fetched ${new Date(leetcodeMediaSnapshot.fetchedAt).toLocaleString('en-US')}.`:'LeetCode did not return the public stats this time. Reopen the page to try a fresh request.'}:sourceRecord;
      const image=dialog.querySelector('.preview-image');
      const trophy=dialog.querySelector('.preview-empty-trophy');
      const plinth=dialog.querySelector('.preview-plinth');
      const casePanel=dialog.querySelector('.preview-case');
      const statsPanel=dialog.querySelector('.leetcode-breakdown');
      const factsPanel=dialog.querySelector('.achievement-facts');
      const eyebrow=dialog.querySelector('#achievement-preview-eyebrow');
      const title=dialog.querySelector('#achievement-preview-title');
      const description=dialog.querySelector('#achievement-preview-description');
      const links=dialog.querySelector('#achievement-preview-links');
      casePanel.classList.remove('has-art','has-stats','has-facts');
      statsPanel.hidden=true;statsPanel.replaceChildren();
      factsPanel.hidden=true;factsPanel.replaceChildren();
      if(record){
        eyebrow.textContent=record.eyebrow;title.textContent=record.title;description.textContent=record.description;
        links.innerHTML=record.links.map(([label,url])=>`<a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(label)}</a>`).join('');
        if(record.stats){
          image.hidden=true;image.removeAttribute('src');image.alt='';trophy.hidden=true;plinth.hidden=true;
          casePanel.classList.add('has-stats');
          const circumference=2*Math.PI*47;
          statsPanel.innerHTML=record.stats.map(item=>{const percent=item.count/item.total*100;const offset=circumference*(1-percent/100);return `<div class="leetcode-ring-card" role="img" aria-label="${e(item.difficulty)}: ${item.count} solved out of ${item.total}, ${percent.toFixed(1)} percent"><div class="leetcode-ring-visual"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="leetcode-ring-track" cx="60" cy="60" r="47"></circle><circle class="leetcode-ring-progress ${item.difficulty.toLowerCase()}" cx="60" cy="60" r="47" stroke-dasharray="${circumference.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}"></circle></svg><div class="leetcode-ring-center"><strong>${item.count.toLocaleString('en-US')}</strong><span>solved</span></div></div><strong class="leetcode-ring-difficulty">${e(item.difficulty)}</strong><small>${item.count.toLocaleString('en-US')} / ${item.total.toLocaleString('en-US')}</small></div>`}).join('');
          statsPanel.hidden=false;
        }else if(record.facts||record.medals){
          image.hidden=true;image.removeAttribute('src');image.alt='';trophy.hidden=true;plinth.hidden=true;
          factsPanel.innerHTML=`${record.facts?`<div class="achievement-fact-grid">${record.facts.map(item=>`<div class="achievement-fact"><strong>${e(item.value)}</strong><span>${e(item.label)}</span></div>`).join('')}</div>`:''}${record.medals?`<div class="achievement-medals" aria-label="${e(record.badgeLabel||'LeetCode badges')}">${record.medals.map(([label,src],index)=>`<span class="achievement-medal achievement-medal-${index+1}"><img src="${e(src)}" alt="" loading="lazy"><span>${e(label)}</span></span>`).join('')}</div>`:''}`;
          factsPanel.hidden=false;casePanel.classList.add('has-facts');
        }else{
          image.src=record.image;image.alt=record.alt;image.hidden=false;trophy.hidden=true;plinth.hidden=true;casePanel.classList.add('has-art');
        }
      }else{
        image.hidden=true;image.removeAttribute('src');image.alt='';trophy.hidden=false;plinth.hidden=false;
        eyebrow.textContent='ACHIEVEMENT DISPLAY';title.textContent='Empty display slot';description.textContent='This space is ready for an achievement.';links.replaceChildren();
      }
      if(!dialog.open)dialog.showModal();return;
    }

  function leetCodeRecord(id) {
    const snapshot = leetcodeMediaSnapshot;
    const isContest = id === 'leetcode-contests';
    const data = isContest ? snapshot?.ranking : snapshot?.problems;
    const record = {
      id, short: isContest ? 'LeetCode contests' : 'LeetCode',
      title: isContest ? 'LeetCode · Contest Record' : 'LeetCode · Problems solved',
      links: [['Open LeetCode profile','https://leetcode.com/u/Adham0X1Star/']],
      eyebrow: data ? 'LEETCODE · ' + new Date(snapshot.fetchedAt).toLocaleString('en-US') : 'LEETCODE',
      sub: snapshot ? 'Unavailable' : 'Updating…',
      description: snapshot ? 'Profile data is temporarily unavailable.' : 'Checking the public profile…'
    };
    if (!isContest) {
      record.image = 'assets/leetcode.svg';
      record.alt = 'LeetCode logo';
      if (data) {
        record.sub = num(data.solved) + ' solved';
        record.stats = data.stats;
        record.description = num(data.solved) + ' problems solved on Adham0X1Star, grouped by difficulty.';
      }
    } else {
      record.markClass = 'achievement-mark--contest';
      record.mark = data ? data.topPercentage.toFixed(2) + '%' : '…';
      if (data) {
        record.sub = 'Top ' + record.mark;
        record.description = 'Global contest rank #' + num(data.globalRanking) + ' among ' + num(data.totalParticipants) + ' participants.';
        record.facts = [
          {value:num(Math.round(data.rating)),label:'contest rating'},
          {value:num(data.attendedContestsCount),label:'contests attended'},
          {value:record.mark,label:'top percentile'},
          {value:'#' + num(data.globalRanking),label:'global rank'}
        ];
      }
    }
    return record;
  }

  function updateLeetCodeSlots() {
    const dialog = document.querySelector('.achievement-preview');
    for (const id of ['leetcode-stats','leetcode-contests','leetcode-media']) {
      const slot = main.querySelector(`[data-achievement-id="${id}"]`);
      if (!slot) continue;
      if (id !== 'leetcode-media') {
        const record = leetCodeRecord(id);
        slot.querySelector('.achievement-item-caption small').textContent = record.sub;
        const mark = slot.querySelector('.achievement-mark > span');
        if (mark) mark.textContent = record.mark;
      }
      if (dialog?.open && dialog.dataset.activeId === id) showAchievement(slot);
    }
  }


  function storyViewer() {
    return '<dialog class="story-viewer" aria-labelledby="story-caption"><form method="dialog"><button autofocus>Close</button></form><figure><img alt=""><figcaption id="story-caption"></figcaption></figure></dialog>';
  }

  function experience() {
    return `<div class="content-width teaching-page">
      <h1>Experience</h1>
      <article>
        <img class="teaching-logo" src="assets/voidhub.png" alt="VoidHub">
        <header>
          <h2>Founder &amp; Backend SWE</h2>
          <div><a href="https://voidhub.co/" target="_blank" rel="noopener">VoidHub</a> · Competitive programming platform</div>
          <span><time datetime="2026">2026</time> to Present</span>
        </header>
        <p>As <strong>Founder</strong>, I set VoidHub’s product direction and decide what to build next. I work with university programming communities to understand their needs and weigh new requests against the engineering work needed to keep the platform reliable.</p>
        <p>I’m responsible for <strong>system design and backend architecture</strong>. I define API contracts, model data in PostgreSQL and implement the backend in Go. A key part of my role is deciding which operations need an immediate response and which can run as background jobs.</p>
        <p>I implement authentication and rate limiting, and I set caching rules that balance database load against how quickly users need to see updates.</p>
        <a class="lesson-link" href="#/work/voidhub">Read the VoidHub project story</a>
      </article>
      <article>
        <span class="teaching-logo freelance-mark" aria-hidden="true">AA</span>
        <header>
          <h2>Freelance Software Developer</h2>
          <div>Self-employed · Backend development &amp; automation</div>
          <span><time datetime="2021">2021</time> to Present</span>
        </header>
        <p>Since 2021, I’ve worked with clients on <strong>backend services and web applications</strong>. I translate their day-to-day workflows into application logic, from the data each step needs to the actions a user can take.</p>
        <p>I also develop <strong>Python automation tools and Telegram bots</strong> for repetitive tasks. A bot gives clients a familiar chat interface while the backend handles the work behind each command.</p>
      </article>
    </div>`;
  }

  function teaching() {
    return `<div class="content-width teaching-page">
      <svg width="0" height="0" aria-hidden="true" style="position:absolute">
        <filter id="hnu-transparent" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -4 -4 -4 11 0"/>
        </filter>
      </svg>
      <h1>Teaching</h1>
      <article>
        <img class="teaching-logo hnu" src="assets/hnu-logo.jpg" alt="HNU ICPC">
        <header>
          <h2>Level 0 Instructor</h2>
          <div><a href="https://www.linkedin.com/company/hnu-fcsit-icpc-community/" target="_blank" rel="noopener">HNU FCSIT ICPC Community</a> · Helwan National University</div>
          <small>Technical Committee</small>
          <span><time datetime="2026-10">Oct 2026</time> to Present</span>
        </header>
        <p>As part of HNU’s Technical Committee, I <strong>prepare and teach Level 0 competitive programming sessions</strong>. I plan each session around what students already know and break down new topics into steps they can follow.</p>
        <p>I also <strong>select practice problems</strong> for each topic and arrange them by difficulty. I start with problems that let students apply the idea directly, then introduce harder ones that draw on earlier sessions.</p>
      </article>
      <article>
        <img class="teaching-logo" src="assets/fcds-logo.png" alt="HackerRank FCDS">
        <header>
          <h2>Scientific Committee Member</h2>
          <div><a href="https://www.facebook.com/HackerRankCampusClubFCDS" target="_blank" rel="noopener">HackerRank Campus Club FCDS</a> · Alexandria University</div>
          <span><time datetime="2025-03">Mar 2025</time> to Present</span>
        </header>
        <p>As part of the Scientific Committee at HackerRank FCDS, I <strong>teach algorithms and problem solving</strong>. I prepare visual explanations and code examples to help students connect each topic to the problems they practice.</p>
        <p>I also <strong>manage the <a href="https://leetcode.com/u/HackerRank_FCDS/" target="_blank" rel="noopener">club’s LeetCode page</a></strong>. I plan what to cover and publish illustrated lessons that students can revisit when they practice on their own.</p>
        <div class="lesson-images">
          <button data-story-image><img src="assets/teaching-board.jpg" alt="">Implicit graph walkthrough</button>
          <button data-story-image><img src="assets/teaching-python.jpg" alt="">BFS in Python</button>
        </div>
        <a class="lesson-link" href="https://leetcode.com/discuss/post/7693790/implicit-graph-pattern-you-must-know-boa-v6ai/" target="_blank" rel="noopener">Read the full lesson on LeetCode</a>
      </article>
      ${storyViewer()}
    </div>`;
  }

  function cp() {
    const achievements={
      1:leetCodeRecord('leetcode-stats'),
      2:{id:'metacoder-2026',short:'MetaCoder 2 2026',sub:'University Rank #1',title:'MetaCoder 2 · 2026 · First Place',eyebrow:'MetaCoder 2 · 2026 · University-wide',description:'First place across the university with Twinsszi++. The faculty announcement lists the team as PlusPlusTwinsszi and records more than 60 participating teams.',image:'assets/metacoder-2026-first-place.jpg',alt:'Official MetaCoder 2 2026 first-place photo for PlusPlusTwinsszi, with the team and the first-place award banner.',links:[['Open faculty announcement','https://www.facebook.com/permalink.php?story_fbid=pfbid0UTbt2Zc9XmqqmfFp9PkGkjiYxMeskXrzNyZ99VQVos8Ah5TdyCybuTsCnyymA69Ul&id=61559504129637'],['MetaCoder website','https://www.meta-coder.dev/']]},
      3:{id:'ecpc-2026',short:'ECPC 2026',sub:'Finalist',title:'ECPC 2026 Finalist',eyebrow:'ECPC 2026 · Day 4 Qualifications',description:'Qualified for the Egyptian Collegiate Programming Contest Final with Twinsszi plus plus. The certificate records 57th place among 355 teams; the LinkedIn post notes 3rd place at the university level.',image:'assets/ecpc-2026-certificate.jpg',alt:'ECPC 2026 Day 4 Certificate of Achievement awarded to Adham Ahmed Yousef, recording Fifty-seventh Place.',links:[['Open ICPC certificate PDF','assets/icpc-ecpc-2026-day4-individual.pdf'],['Open LinkedIn post','https://lnkd.in/p/eZZpxnsg']]},
      4:{id:'codeforces-profile',short:'Codeforces',sub:'654 solved · Max 1,491',title:'Codeforces · Problems & Rating',eyebrow:'CODEFORCES PROFILE · NOV 5, 2026',description:'The live Codeforces profile shows 654 problems solved all-time. Current rating is 1,290, with a maximum rating of 1,491 and a peak rank of Specialist.',logo:'assets/codeforces.svg',facts:[{value:'654',label:'problems solved'},{value:'1,491',label:'maximum rating'},{value:'1,290',label:'current rating'},{value:'Specialist',label:'peak rank'}],links:[['Open Codeforces profile','https://codeforces.com/profile/AdhamAfterMidnight']]},
      5:{id:'hackerrank-python',short:'Python',sub:'#1 global',title:'HackerRank · Python · Rank #1',eyebrow:'HACKERRANK · PYTHON PRACTICE · NOV 5, 2026',description:'Ranked #1 on HackerRank’s Python practice track, with all 115 challenges solved and 2,305 points. The profile badge is at Gold level.',logo:'assets/hackerrank.svg',facts:[{value:'#1',label:'global rank'},{value:'115 / 115',label:'challenges solved'},{value:'2,305',label:'practice points'}],links:[['Open Python practice profile','https://www.hackerrank.com/domains/python?filters%5Bstatus%5D%5B%5D=unsolved&badge_type=python'],['Open HackerRank profile','https://www.hackerrank.com/profile/Adham0X1Star']]},
      6:{id:'hackerrank-problem-solving',short:'Problem Solving',sub:'#43 Egypt',title:'HackerRank · Problem Solving · Egypt #43',eyebrow:'HACKERRANK · EGYPT COUNTRY FILTER · NOV 5, 2026',description:'The HackerRank Algorithms practice leaderboard with Egypt selected shows Adham0X1Star at #43. The Problem Solving profile separately shows 95 of 563 challenges solved and 3,630.23 points; the filtered leaderboard score is 3,455.23 for its Algorithms practice track.',logo:'assets/hackerrank.svg',facts:[{value:'#43',label:'Egypt rank'},{value:'95 / 563',label:'challenges solved'},{value:'3,630.23',label:'Problem Solving points'}],links:[['Open Egypt-filtered leaderboard','https://www.hackerrank.com/leaderboard?filter=Egypt&filter_on=country&page=1&track=algorithms&type=practice'],['Open HackerRank profile','https://www.hackerrank.com/profile/Adham0X1Star']]},
      7:{id:'leetcode-badges',short:'LeetCode badges',sub:'40 badges',title:'LeetCode · Badge Collection',eyebrow:'LEETCODE PROFILE · NOV 5, 2026',description:'The profile lists 40 badges, including the 365 Days, 500 Days, and Annual Badge 2026 milestones. The activity panel shows a 366-day maximum streak.',mark:'40',markClass:'achievement-mark--leetcode',badgeImages:['assets/badges/leetcode-0.png','assets/badges/leetcode-1.png','assets/badges/leetcode-2.png'],facts:[{value:'40',label:'profile badges'},{value:'366',label:'day max streak'}],medals:['365 Days','500 Days','Annual 2026'],links:[['Open LeetCode profile','https://leetcode.com/u/Adham0X1Star/']]},
      8:leetCodeRecord('leetcode-contests'),
      26:{id:'leetcode-contribution',short:'LeetCode contribution',sub:'Accepted report',title:'LeetCode · Accepted Contribution',eyebrow:'LEETCODE · ACCEPTED CONTRIBUTION',description:'A missing-testcase report for Rank Teams by Votes was accepted and earned 100 LeetCoins.',display:'leetcode-contribution',facts:[{value:'100',label:'LeetCoins awarded'},{value:'Accepted',label:'Rank Teams by Votes report'}],links:[['View accepted report','https://github.com/LeetCode-Feedback/LeetCode-Feedback/issues/33891'],['Open LeetCode profile','https://leetcode.com/u/Adham0X1Star/']]},
      27:{id:'metacoder-2025',short:'MetaCoder 2025',sub:'4th place',title:'MetaCoder 2025 · 4th Place',eyebrow:'METACODER · 2025 RESULT',description:'Placed 4th in MetaCoder 2025.',mark:'4th',markClass:'achievement-mark--metacoder-2025',facts:[{value:'4th',label:'place'},{value:'2025',label:'MetaCoder'}],links:[['MetaCoder website','https://www.meta-coder.dev/']]},
      28:{id:'voidhub-problem-contribution',short:'VoidHub',sub:'Problem setter',title:'VoidHub · 20+ Problems',eyebrow:'VOIDHUB · PROBLEM CONTRIBUTIONS',description:'More than 20 problems on VoidHub, including two original problems authored for the platform.',display:'voidhub-problems',facts:[{value:'+20',label:'problems on VoidHub'},{value:'2',label:'originals authored'}],links:[['Explore VoidHub problems','https://voidhub.co/problems?collection=voidhub'],['Visit VoidHub','https://voidhub.co/']]},
      29:{id:'hackerrank-gold-badges',short:'Gold badges',sub:'7 profile badges',title:'HackerRank · Gold Badges',eyebrow:'HACKERRANK PROFILE · NOV 6, 2026',description:'Seven badges currently shown at Gold level on the public profile.',badgeImages:['assets/badges/hackerrank-gold-problem-solving.svg?v=labels-3','assets/badges/hackerrank-gold-cpp.svg?v=labels-3','assets/badges/hackerrank-gold-python.svg?v=labels-3','assets/badges/hackerrank-gold-days-of-code.svg?v=labels-3','assets/badges/hackerrank-gold-days-of-statistics.svg?v=labels-3','assets/badges/hackerrank-gold-sql.svg?v=labels-3','assets/badges/hackerrank-gold-c.svg?v=labels-3'],links:[['Open HackerRank profile','https://www.hackerrank.com/profile/Adham0X1Star']]},
      25:{id:'leetcode-media',short:'LeetCode Media',sub:'Profile snapshot',title:'LeetCode Media · Community Stats',eyebrow:'LEETCODE PROFILE',description:'Public LeetCode community metrics, recorded on December 18, 2026.',liveMedia:true,links:[['Open LeetCode profile','https://leetcode.com/u/Adham0X1Star/']]},
      9:{id:'icpc-ecpc-2026-team',short:'ECPC Q Day 4 · Team',sub:'57th place · Twinsszi++',title:'2026 ECPC Qualifications · Day 4 · Team Certificate',eyebrow:'ICPC TEAM CERTIFICATE · 15 AUGUST 2026',description:'Team Certificate of Achievement for Twinsszi++ at the 2026 ECPC Qualifications Day 4. The certificate records 57th place.',image:'assets/icpc-ecpc-2026-day4-team.png',alt:'2026 ICPC ECPC Qualifications Day 4 team certificate, recording Fifty-seventh Place for Twinsszi plus plus.',links:[['Open team certificate PDF','assets/icpc-ecpc-2026-day4-team.pdf']]},
      10:{id:'icpc-egyptian-2026-individual',short:'Egyptian CPC 2026',sub:'Honorable Mention · Individual',title:'2026 ICPC Egyptian CPC · Honorable Mention',eyebrow:'ICPC CERTIFICATE · 23 AUGUST 2026',description:'Individual certificate awarded to Adham Ahmed Yousef with an Honorable Mention in the 2026 ICPC Egyptian Collegiate Programming Contest.',image:'assets/icpc-egyptian-cpc-2026-individual.png',alt:'2026 ICPC Egyptian Collegiate Programming Contest certificate awarded to Adham Ahmed Yousef with an Honorable Mention.',links:[['Open individual certificate PDF','assets/icpc-egyptian-cpc-2026-individual.pdf']]},
      11:{id:'icpc-egyptian-2026-team',short:'Egyptian CPC · Team',sub:'Honorable Mention · Twinsszi++',title:'2026 ICPC Egyptian CPC · Team Certificate',eyebrow:'ICPC TEAM CERTIFICATE · 23 AUGUST 2026',description:'Team Certificate of Achievement for Twinsszi++ in the 2026 ICPC Egyptian Collegiate Programming Contest. The team received an Honorable Mention.',image:'assets/icpc-egyptian-cpc-2026-team.png',alt:'2026 ICPC Egyptian Collegiate Programming Contest team certificate for Twinsszi plus plus, awarded an Honorable Mention.',links:[['Open team certificate PDF','assets/icpc-egyptian-cpc-2026-team.pdf']]},
      12:{id:'icpc-acpc-kickoff-2025',short:'ACPC Kickoff 2025',sub:'Honorable Mention',title:'2025 ICPC ACPC Kickoff · Honorable Mention',eyebrow:'ICPC CERTIFICATE · 25–26 APRIL 2025',description:'Individual certificate for the 2025 ICPC ACPC Kickoff Online Individual Contest, awarded to Adham Ahmed Yousef with an Honorable Mention.',image:'assets/icpc-acpc-kickoff-placement.png',alt:'ICPC certificate awarded to Adham Ahmed Yousef with an Honorable Mention at the 2025 ACPC Kickoff Online Individual Contest.',links:[['Open certificate PDF','assets/icpc-acpc-kickoff-2025.pdf']]},
      13:{id:'icpc-ecpc-2025-individual',short:'ECPC Q Day 4',sub:'5th place · University',title:'2025 ICPC ECPC Qualifications · Day 4',eyebrow:'ICPC CERTIFICATE · 3 AUGUST 2025',description:'Finished 5th among university teams in the 2025 ECPC Qualifications Day 4. The individual ICPC certificate records 96th place overall.',image:'assets/icpc-ecpc-day4-individual-placement.png',alt:'2025 ICPC ECPC Qualifications Day 4 individual certificate. Adham Ahmed Yousef placed 5th at the university level and 96th overall.',links:[['Open individual certificate PDF','assets/icpc-ecpc-2025-day4-individual.pdf']]},
      14:{id:'icpc-ecpc-2025-team',short:'ECPC Q Day 4 · Team',sub:'5th place · University',title:'2025 ECPC Qualifications · Team Certificate',eyebrow:'ICPC TEAM CERTIFICATE · 3 AUGUST 2025',description:'Team Certificate of Achievement for Fasa7 al Se7lya at the 2025 ECPC Qualifications Day 4. The team placed 5th at the university level; the certificate records 96th place overall.',image:'assets/icpc-ecpc-2025-day4-team.png',alt:'2025 ICPC ECPC Qualifications Day 4 team certificate. Fasa7 al Se7lya placed 5th at the university level and 96th overall.',links:[['Open team certificate PDF','assets/icpc-ecpc-2025-day4-team.pdf']]},
      17:{id:'hackerrank-cert-problem-solving',short:'Problem Solving',sub:'2 certificates',title:'HackerRank · Problem Solving · 2 Certificates',eyebrow:'HACKERRANK CERTIFICATES',description:'Two Problem Solving certificates, Basic and Intermediate, issued to Adham0X1Star.',logo:'assets/hackerrank.svg',facts:[{value:'2',label:'certificates'},{value:'Basic + Intermediate',label:'levels'}],links:[['Verify Problem Solving (Basic)','https://www.hackerrank.com/certificates/c92ad18a01b4'],['Verify Problem Solving (Intermediate)','https://www.hackerrank.com/certificates/743fa98b1bd1']]},
      18:{id:'hackerrank-cert-python',short:'Python',sub:'Basic certificate',title:'HackerRank · Python (Basic)',eyebrow:'HACKERRANK CERTIFICATE',description:'Python (Basic) certificate issued to Adham0X1Star.',logo:'assets/hackerrank.svg',facts:[{value:'Basic',label:'certificate level'}],links:[['Verify Python (Basic)','https://www.hackerrank.com/certificates/7cfa8badcba1']]},
      19:{id:'hackerrank-cert-swe-roles',short:'Software Engineer Roles',sub:'2 role certificates',title:'HackerRank · Software Engineer Role Certificates',eyebrow:'HACKERRANK CERTIFICATES',description:'Two HackerRank role certificates: Software Engineer and Software Engineer Intern.',logo:'assets/hackerrank.svg',facts:[{value:'2',label:'role certificates'}],links:[['Verify Software Engineer Role','https://www.hackerrank.com/certificates/5dc0805d082a'],['Verify Software Engineer Intern Role','https://www.hackerrank.com/certificates/202a55461b23']]},
      20:{id:'hackerrank-cert-rest-api',short:'REST API',sub:'Intermediate certificate',title:'HackerRank · REST API (Intermediate)',eyebrow:'HACKERRANK CERTIFICATE',description:'REST API (Intermediate) certificate issued to Adham0X1Star.',logo:'assets/hackerrank.svg',facts:[{value:'Intermediate',label:'certificate level'}],links:[['Verify REST API (Intermediate)','https://www.hackerrank.com/certificates/f9232a3ec567']]},
      21:{id:'hackerrank-cert-sql',short:'SQL',sub:'2 certificates',title:'HackerRank · SQL · 2 Certificates',eyebrow:'HACKERRANK CERTIFICATES',description:'Two SQL certificates, Basic and Intermediate, issued to Adham0X1Star.',logo:'assets/hackerrank.svg',facts:[{value:'2',label:'certificates'},{value:'Basic + Intermediate',label:'levels'}],links:[['Verify SQL (Basic)','https://www.hackerrank.com/certificates/09219cc5f5d1'],['Verify SQL (Intermediate)','https://www.hackerrank.com/certificates/50b07812484e']]},
      22:{id:'hackerrank-cert-java',short:'Java',sub:'Basic certificate',title:'HackerRank · Java (Basic)',eyebrow:'HACKERRANK CERTIFICATE',description:'Java (Basic) certificate issued to Adham0X1Star.',logo:'assets/hackerrank.svg',facts:[{value:'Basic',label:'certificate level'}],links:[['Verify Java (Basic)','https://www.hackerrank.com/certificates/343531752976']]}
    };
    const slotButton=slot=>{
      const achievement=achievements[slot];
      const label=achievement?`View ${achievement.title}`:`Open empty achievement slot ${slot}`;
      const visual=achievement?.display==='leetcode-contribution'?'<span class="achievement-contribution-mark achievement-contribution-mark--leetcode" aria-hidden="true"><img src="assets/leetcode.svg" alt=""><span><strong>100</strong><small>LEETCOINS</small></span></span>':achievement?.display==='voidhub-problems'?'<span class="achievement-contribution-mark achievement-contribution-mark--voidhub" aria-hidden="true"><strong>+20</strong><small>PROBLEMS ON VOIDHUB</small></span>':achievement?.liveMedia?`<span class="live-media-display" data-live-media-stats aria-live="polite"><span class="live-media-brand"><img src="assets/leetcode.svg" alt="" loading="lazy"><span>MEDIA</span></span><span class="live-media-grid"><span><strong data-live-value="views">—</strong><small>VIEWS</small></span><span><strong data-live-value="solutions">—</strong><small>SOLUTIONS</small></span><span><strong data-live-value="discussions">—</strong><small>DISCUSS</small></span><span><strong data-live-value="reputation">—</strong><small>REPUTATION</small></span></span><span class="live-media-status" data-live-status>Loading profile snapshot</span></span>`:achievement?.badgeImages?`<span class="achievement-badge-stack" aria-hidden="true">${achievement.badgeImages.map((src,index)=>`<img src="${e(src)}" alt="" loading="lazy" class="achievement-badge-stack-item badge-stack-${index+1}">`).join('')}</span>`:achievement?.logo?`<span class="achievement-brand-mark" aria-hidden="true"><img src="${e(achievement.logo)}" alt="" loading="lazy"></span>`:achievement?.mark?`<span class="achievement-mark ${achievement.markClass}" aria-hidden="true"><span>${e(achievement.mark)}</span><i></i></span>`:achievement?`<img class="slot-art${achievement.id.startsWith('icpc-')?' slot-art--certificate':''}" src="${e(achievement.image)}" alt="" loading="lazy"><span class="slot-art-shade" aria-hidden="true"></span>`:`<span class="empty-trophy" aria-hidden="true">${icon('trophy')}</span><span class="empty-plinth" aria-hidden="true"></span>`;
      return `<button class="empty-achievement${achievement?' is-filled':''}${achievement?.id==='ecpc-2026'?' achievement-ecpc':''}${achievement?.id==='metacoder-2026'?' achievement-metacoder':''}${achievement?.id==='leetcode-stats'?' achievement-leetcode':''}${achievement?.id==='leetcode-badges'?' achievement-leetcode-badges':''}${achievement?.id==='leetcode-contribution'?' achievement-leetcode-contribution':''}${achievement?.id==='metacoder-2025'?' achievement-metacoder-2025':''}${achievement?.id==='voidhub-problem-contribution'?' achievement-voidhub-contribution':''}${achievement?.id==='hackerrank-gold-badges'?' achievement-hackerrank-gold':''}${achievement?.liveMedia?' achievement-live-media':''}${achievement?.id.startsWith('hackerrank-')?' achievement-hackerrank':''}${achievement?.id.startsWith('icpc-')?' achievement-icpc':''}" type="button" data-achievement-slot="${slot}" ${achievement?`data-achievement-id="${achievement.id}"`:''} aria-label="${e(label)}">${visual}${achievement?`<span class="achievement-item-caption"><strong>${e(achievement.short)}</strong><small>${e(achievement.sub)}</small></span>`:''}</button>`;
    };
    const shelf=(row,slots,bodyClass='')=>`<section class="cabinet-shelf shelf-row-${row} ${bodyClass}" aria-label="Achievement shelf ${row}"><div class="cabinet-shelf-label"><span>0${row}</span><i></i></div><div class="cabinet-shelf-slots ${bodyClass}">${slots.map(slotButton).join('')}</div><div class="cabinet-shelf-board" aria-hidden="true"></div></section>`;
    const contributionShelf='<section class="cabinet-shelf shelf-row-7" aria-label="CP results and contributions">'+
      '<div class="cabinet-group-heading"><span>CP RESULTS &amp; CONTRIBUTIONS</span><small>3 achievements</small></div>'+
      '<div class="cabinet-shelf-label"><span>07</span><i></i></div>'+
      '<div class="cabinet-shelf-slots">'+[26,27,28].map(slotButton).join('')+'</div>'+
      '<div class="cabinet-shelf-board" aria-hidden="true"></div></section>';
    const shelves=`<section class="cabinet-shelf shelf-row-1" aria-label="Featured achievements"><div class="cabinet-shelf-label"><span>01</span><i></i></div><div class="cabinet-shelf-slots first-shelf-layout"><div class="first-shelf-part" aria-label="LeetCode and MetaCoder"><div class="first-shelf-part-slots">${slotButton(1)}${slotButton(2)}</div></div><div class="first-shelf-part" aria-label="ECPC and Codeforces"><div class="first-shelf-part-slots">${slotButton(3)}${slotButton(4)}</div></div></div><div class="cabinet-shelf-board" aria-hidden="true"></div></section>`+
      `<section class="cabinet-shelf shelf-row-2" aria-label="HackerRank and LeetCode profile achievements"><div class="cabinet-shelf-label"><span>02</span><i></i></div><div class="cabinet-shelf-slots second-shelf-layout"><div class="second-shelf-part" aria-label="HackerRank achievements"><span class="second-shelf-heading"><img src="assets/hackerrank.svg" alt="">HACKERRANK</span><div class="second-shelf-part-slots hackerrank-shelf-slots">${slotButton(5)}${slotButton(6)}${slotButton(29)}</div></div><div class="second-shelf-part second-shelf-part--leetcode" aria-label="LeetCode achievements"><span class="second-shelf-heading">LEETCODE</span><div class="second-shelf-part-slots leetcode-shelf-slots">${slotButton(7)}${slotButton(8)}${slotButton(25)}</div></div></div><div class="cabinet-shelf-board" aria-hidden="true"></div></section>`+
      `<section class="cabinet-shelf shelf-row-3" aria-label="2026 ICPC certificates"><div class="cabinet-group-heading"><span>ICPC CERTIFICATES · 2026</span><small>3 records</small></div><div class="cabinet-shelf-label"><span>03</span><i></i></div><div class="cabinet-shelf-slots certificate-shelf-slots">${[9,10,11,16].map(slotButton).join('')}</div><div class="cabinet-shelf-board" aria-hidden="true"></div></section>`+
      `<section class="cabinet-shelf shelf-row-4" aria-label="2025 ICPC certificates"><div class="cabinet-group-heading"><span>ICPC CERTIFICATES · 2025</span><small>3 records</small></div><div class="cabinet-shelf-label"><span>04</span><i></i></div><div class="cabinet-shelf-slots certificate-shelf-slots">${[12,13,14,15].map(slotButton).join('')}</div><div class="cabinet-shelf-board" aria-hidden="true"></div></section>`+
      `<section class="cabinet-shelf shelf-row-5" aria-label="HackerRank certificate groups, first shelf"><div class="cabinet-group-heading"><span><img src="assets/hackerrank.svg" alt="">HACKERRANK CERTIFICATES</span><small>9 certificates · 6 groups</small></div><div class="cabinet-shelf-label"><span>05</span><i></i></div><div class="cabinet-shelf-slots certificate-shelf-slots">${[17,18,19,23].map(slotButton).join('')}</div><div class="cabinet-shelf-board" aria-hidden="true"></div></section>`+
      `<section class="cabinet-shelf shelf-row-6" aria-label="HackerRank certificate groups, second shelf"><div class="cabinet-shelf-label"><span>06</span><i></i></div><div class="cabinet-shelf-slots certificate-shelf-slots">${[20,21,22,24].map(slotButton).join('')}</div><div class="cabinet-shelf-board" aria-hidden="true"></div></section>`;
    return `<div class="content-width cp-page personal-cp cabinet-page">${pageHeader('Eng.Adham Ahmed / Competitive programming','CP Journey','A collection of milestones, displayed one achievement at a time.')}<section class="achievement-cabinet" data-cabinet-design="minimal" aria-label="Achievement cabinet"><header class="cabinet-top"><span>AA</span><div class="cabinet-lights"><i></i><i></i><i></i><i></i></div><span>COLLECTION</span></header><div class="cabinet-interior">${shelves}${contributionShelf}</div><footer class="cabinet-base"><span>COMPETITIVE PROGRAMMING</span><span>OPEN A SLOT TO PREVIEW</span></footer></section><dialog class="achievement-preview" aria-labelledby="achievement-preview-title"><button class="preview-close" type="button" aria-label="Close preview">×</button><div class="preview-case"><div class="preview-glint"></div><img class="preview-image" hidden><div class="preview-empty-trophy">${icon('trophy')}</div><div class="preview-plinth"></div><div class="leetcode-breakdown" hidden></div><div class="achievement-facts" hidden></div></div><div class="preview-caption"><span class="quiet-label" id="achievement-preview-eyebrow">ACHIEVEMENT DISPLAY</span><h2 id="achievement-preview-title">Empty display slot</h2><p id="achievement-preview-description">This space is ready for an achievement.</p><div class="preview-actions" id="achievement-preview-links"></div></div></dialog></div>`;
  }

  function practicalSkills() {
    const logos={Go:'go',Gin:'gin',Python:'python',Flask:'flask',PostgreSQL:'postgresql',Redis:'redis','SQL Server':'microsoftsqlserver',Java:'java','C++':'cplusplus',JavaScript:'javascript',HTML:'html5',CSS:'css3'};
    const groups = [
     ['Backend engineering','Go,Gin,PostgreSQL,Redis','At VoidHub, I design APIs for live contests and decide which tasks can run in the background. I also manage authentication, rate limits and caching.','VoidHub','work/voidhub'],
     ['Automation','Python,Flask,SQL Server','My freelance work includes web services, Python scripts and Telegram bots that let clients run recurring tasks from a chat.','Experience','experience'],
     ['Developer tools','JavaScript,HTML,CSS','I build browser extensions that bring local rankings, streaks and clearer test cases into the LeetCode interface.','Local-Leet++ & LeetCase','work?category=extension'],
     ['Problem solving','C++,Java,Python','I write contest problems, prepare reference solutions and design test cases that catch incorrect approaches.','CP journey','cp']
    ];
    return `<section class="practice" aria-labelledby="practice-title">
      <h2 id="practice-title">Technical skills</h2>
      ${groups.map(([title, tech, detail, link, route]) => `
        <div class="practice-row">
          <div><h3>${e(title)}</h3><a href="#/${route}">${e(link)}</a></div>
          <div><p>${e(detail)}</p>
            <ul>${tech.split(',').map(name => `<li><img src="assets/skills/${logos[name]}.svg" width="22" height="22" alt="">${e(name)}</li>`).join('')}</ul>
          </div>
        </div>`).join('')}
      <section class="practice-education">
        <h2>Education</h2>
        <div>
          <svg viewBox="0 0 32 32" aria-hidden="true"><path d="m2 12 14-7 14 7-14 7zM7 15v8q9 7 18 0v-8m4-2v9"/></svg>
          <div><h3>B.Sc. in Computer Science</h3><p>Helwan National University · Robotics track</p></div>
          <span>Expected graduation <time datetime="2028">2028</time></span>
        </div>
      </section>
    </section>`;
  }

  function about() {
    const versions=['story','profile','chronicle','minimal','journal'];
    const params=new URLSearchParams(location.hash.split('?')[1]||'');
    const version='story';
    const heading=`<header class="about-heading"><span>ABOUT</span><h1>Eng.Adham Ahmed</h1><p>Backend SWE and Student Robotics Engineer</p><div class="about-heading-actions">${cvDownloadLink()}</div></header>`;
    const story=`<article class="bio-article"><p class="bio-lead">I am a <strong>Backend SWE</strong> and Computer Science student specializing in Robotics. My work combines backend development with a strong grounding in algorithms, data structures, and system design.</p><p>Since 2021, I have worked as a freelance software developer, building backend systems, Python automation tools, Telegram bots, and web applications for clients. I am also the <strong>Founder of VoidHub</strong>, a personal side project that I build and maintain alongside my freelance work and studies. Developing it gives me room to take a product from idea to a working platform, including its backend, APIs, data layer, authentication, background jobs, rate limiting, and real-time features.</p><p>My main backend tools are <strong>Python, Flask, Go, and Gin</strong>. I also work with PostgreSQL, Microsoft SQL Server, and Redis for caching, distributed locks, and presence tracking. My broader toolkit includes Java, C++, C, JavaScript, HTML, CSS, and Git.</p><p>Competitive programming is a major part of how I learn and solve technical problems. I work through algorithmic challenges, write original problems, develop intended solutions, and build test cases that cover edge conditions. As a <strong>Problem Setter with CPC Focused Training on Codeforces</strong>, I prepare problems and review submitted solutions and other setters’ work.</p><p>I also create visual explanations and learning materials for competitive programming as a <strong>Scientific Committee Member with HackerRank FCDS</strong>. During the 2025–2026 season, I led ECPC team practice and helped organize preparation for contests.</p></article>`;
    const chronology=`<section class="bio-record"><h2>Experience</h2><div class="bio-date"><time>2021 to present</time><p><strong>Freelance Software Developer.</strong> Backend systems, Python automation, Telegram bots, and web applications.</p></div><div class="bio-date"><time>2025 to present</time><p><strong>Problem Setter, CPC Focused Training on Codeforces.</strong> Problem writing, solutions, test cases, and contest review.</p></div><div class="bio-date"><time>2025 to present</time><p><strong>Scientific Committee, HackerRank FCDS.</strong> Educational content and visual materials.</p></div><div class="bio-date"><time>2025 to 2026</time><p><strong>ECPC Team Leader, Helwan University.</strong> Team practice and contest preparation.</p></div></section>`;

    const profile=`<article class="bio-article"><p class="bio-lead">I build backend systems and web applications, with a focus on real-time products, APIs, and data driven services.</p><p>Since 2021, I have worked as a freelance software developer, building backend services, automation tools, Telegram bots, and web applications. My projects include VoidHub and ECPC Analytics.</p><p>My work in competitive programming also includes problem setting and educational content, alongside my contest participation. I contribute to CP-Hub at Helwan University and the HackerRank FCDS Scientific Committee, and have led ECPC team practice.</p><p>I am studying Computer Science on the Robotics track at Helwan National University.</p></article>`;
    const skills = practicalSkills();
    const minimal=`<article class="bio-article"><p class="bio-lead">I am a Computer Science student on the Robotics track at Helwan National University, with a focus on backend software development.</p><p>Since 2021, I have worked as a freelance developer. I build backend systems, Python automation tools, Telegram bots, and web applications for clients.</p><p>My projects include VoidHub, a real-time competitive programming platform, and ECPC Analytics, which organizes contest and participant data. I also built a Quran reading reminder bot for Telegram.</p></article>${chronology}${skills}`;
    const journal=`${chronology}${story}${skills}`;
    const body=version==='story'?`${story}${chronology}${skills}`:version==='profile'?`${profile}${chronology}${skills}`:version==='chronicle'?`${chronology}${story}${skills}`:version==='minimal'?minimal:journal;
    return `<div class="about-page about-story-${version}">${heading}<div class="about-story-grid"><main>${body}<footer class="bio-contact">Cairo, Egypt</footer></main></div></div>`;
  }



  function notFound() {return `<div class="content-width">${pageHeader('Page not found','Let’s get you back.','The page you requested does not exist in this portfolio.')}<div style="margin-bottom:100px">${routeLink('','Back to the overview','btn')}</div></div>`;}
  function currentRoute() {return (location.hash.replace(/^#\/?/,'') || '').split('?')[0];}
  async function refreshLeetCodeMedia() {
    const requestId=++leetcodeMediaRequest;
    const panel=main.querySelector('[data-live-media-stats]');
    if(!panel)return;
    const status=panel.querySelector('[data-live-status]');
    status.textContent='Loading profile snapshot';

    try {
      const response=await fetch('./lc-public.json',{cache:'no-store',headers:{Accept:'application/json'}});
      const payload=await response.json();
      if(!response.ok || !['views','solutions','discussions','reputation'].every(key=>Number.isFinite(payload?.[key])))throw new Error('Live profile data unavailable');
      if(requestId!==leetcodeMediaRequest || !panel.isConnected)return;
      leetcodeMediaSnapshot=payload;
      updateLeetCodeSlots();
      panel.querySelectorAll('[data-live-value]').forEach(item=>{item.textContent=num(payload[item.dataset.liveValue]);});
      const updated=new Date(payload.fetchedAt);
      status.textContent='Snapshot � '+updated.toLocaleDateString('en-US');
    } catch {
      if(requestId!==leetcodeMediaRequest || !panel.isConnected)return;
      if (!leetcodeMediaSnapshot) {
        leetcodeMediaSnapshot = {unavailable:true};
        updateLeetCodeSlots();
      }
      panel.querySelectorAll('[data-live-value]').forEach(item=>{item.textContent='—';});
      status.textContent='LIVE DATA UNAVAILABLE';
    }
  }
  setInterval(() => {
    if (!document.hidden && currentRoute() === 'cp') void refreshLeetCodeMedia();
  }, 300000);

  function render({focus=false,scroll=false}={}) {
    const route = currentRoute();
    const category = route === 'work' ? new URLSearchParams(location.hash.split('?')[1]).get('category') : null;
    main.innerHTML = route === '' ? home() : route === 'work' ? work(category) : route.startsWith('work/') ? caseStudy(route.slice(5)) : route === 'experience' ? experience() : route === 'cp' ? cp() : route === 'teaching' ? teaching() : route === 'about' ? about() : notFound();
    const nav = route.startsWith('work') ? 'work' : route || 'home';
    document.querySelectorAll('[data-nav]').forEach(link=>{
      if (link.dataset.nav===nav) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    });
    const titles = {'':'Overview',work:'Selected work',experience:'Experience',cp:'Competitive programming',teaching:'Teaching',about:'About & capabilities',contact:'Get in touch'};
    const project = route.startsWith('work/') ? data.projects.find(p=>p.id===route.slice(5)) : null;
    document.title = `${project?.name || workCategories.get(category) || titles[route] || 'Page not found'} | ${data.profile.name || 'Portfolio'}`;
    document.querySelector('.primary-nav').classList.remove('is-open');
    document.querySelector('.menu-toggle').setAttribute('aria-expanded','false');
    document.querySelector('.menu-toggle').setAttribute('aria-label','Open navigation');
    if (focus) main.focus({preventScroll:true});
    if (scroll) window.scrollTo({top:0,behavior:'instant'});
    const sectionId = new URLSearchParams(location.hash.split('?')[1] || '').get('section');
    const section = sectionId && document.getElementById(sectionId);
    if (section) section.scrollIntoView({behavior:'instant',block:'start'});
    if(route==='cp')void refreshLeetCodeMedia();
  }
  function selectDesign(design,save=true) {
    if (!designs.includes(design)) return;
    state.design = design;
    document.documentElement.dataset.design = design;
    const heroHeading = main.querySelector('.hero h1');
    if (heroHeading) heroHeading.innerHTML = homeTitle();
    document.querySelectorAll('[data-design-choice]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.designChoice===design)));
    if (save) {
      try {localStorage.setItem('portfolio-design',design);} catch {}
      const url = new URL(location.href);url.searchParams.set('design',design);history.replaceState(null,'',url);
    }
  }
  const themeButton=document.querySelector('.theme-toggle');
  document.documentElement.dataset.lightPalette='mist';
  function applyTheme(theme,save=false){
    document.documentElement.dataset.theme=theme;
    const label=theme==='dark'?'Switch to light theme':'Switch to dark theme';
    themeButton.setAttribute('aria-label',label);themeButton.title=label;
    if(save){try{localStorage.setItem('portfolio-theme',theme);}catch{}}
  }
  let savedTheme=null;
  try{savedTheme=localStorage.getItem('portfolio-theme');}catch{}
  applyTheme(savedTheme==='light'?'light':'dark');
  themeButton.addEventListener('click',()=>applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark',true));
  document.addEventListener('click',event=>{
    const view = event.target.closest('[data-platform-view]');
    if (view) {
      const preview = view.closest('.platform-preview');
      const image = preview.querySelector('img');
      image.src = view.dataset.platformView;
      image.alt = view.dataset.caption;
      preview.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button === view)));
      return;
    }
    const thumb = event.target.closest('[data-story-image]');
    if (thumb) {
      const viewer = main.querySelector('.story-viewer');
      viewer.querySelector('img').src = thumb.querySelector('img').src;
      viewer.querySelector('figcaption').textContent = thumb.textContent.trim();
      viewer.showModal();
      return;
    }
    const slot=event.target.closest('[data-achievement-slot]');
    if(slot) return showAchievement(slot);
    if(event.target.closest('.preview-close')){document.querySelector('.achievement-preview')?.close();return;}
    if(event.target.matches('.achievement-preview')){document.querySelector('.achievement-preview')?.close();return;}
    const skip = event.target.closest('.skip-link');
    if (skip) {event.preventDefault();main.focus();main.scrollIntoView({behavior:'instant'});return;}
    const design = event.target.closest('[data-design-choice]');
    if (design) {selectDesign(design.dataset.designChoice);return;}
    const aboutDesign=event.target.closest('[data-about-design]');
    if(aboutDesign){document.querySelectorAll('[data-about-design]').forEach(b=>b.setAttribute('aria-pressed',String(b===aboutDesign)));const u=new URL(location.href);u.hash=`/about?version=${aboutDesign.dataset.aboutDesign}`;history.replaceState(null,'',u);render();return;}
    const menu = event.target.closest('.menu-toggle');
    if (menu) {const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');document.querySelector('.primary-nav').classList.toggle('is-open',open);return;}
    const scroll = event.target.closest('[data-scroll-to]');
    if (scroll) {event.preventDefault();const section=document.getElementById(scroll.dataset.scrollTo);if(section){const sectionUrl=new URL(location.href);sectionUrl.hash='/cp?section='+scroll.dataset.scrollTo;history.replaceState(null,'',sectionUrl);section.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});section.setAttribute('tabindex','-1');section.focus({preventScroll:true});}return;}
  });
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){document.querySelector('.primary-nav').classList.remove('is-open');document.querySelector('.menu-toggle').setAttribute('aria-expanded','false');document.querySelector('.menu-toggle').setAttribute('aria-label','Open navigation');}});
  window.addEventListener('hashchange',()=>render({focus:true,scroll:true}));
  let saved = null;try{saved=localStorage.getItem('portfolio-design');}catch{}
  const initial = new URLSearchParams(location.search).get('design');
  selectDesign(designs.includes(initial)?initial:designs.includes(saved)?saved:'studio',false);
  if (data.profile.name) document.querySelector('.brand-label').innerHTML=`${e(data.profile.name)}<span class="brand-role">${e(data.profile.title)} | ${e(data.profile.secondaryTitle)}</span>`;
  document.querySelector('.site-footer').innerHTML = `<a class="footer-brand" href="#/">Eng.Adham Ahmed</a><p>SWE | Student Robotics Engineer</p>${socials(true)}`;
  render();
  const syncAboutDesign=()=>{const panel=document.querySelector('.about-design-switch');if(!panel)return;const on=currentRoute()==='about';panel.hidden=!on;if(on){const layout=new URLSearchParams(location.hash.split('?')[1]||'').get('version')||'story';panel.querySelectorAll('[data-about-design]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.aboutDesign===layout)));}};
  window.addEventListener('hashchange',syncAboutDesign);syncAboutDesign();
})();
