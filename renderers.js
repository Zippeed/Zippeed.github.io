import { staticData } from './data.js';
import { icon } from './icons.js';
import { escapeHtml as esc } from './ui.js';

const socialIcons = ['twitch', 'x-twitter', 'instagram', 'github', 'steam', 'lastfm', 'letterboxd'];
export function renderProfile(t, u, status, superMode = false) {
  return `
    <section class="profile-hero" aria-labelledby="profile-title">
      <figure class="profile-scene">
        <img class="profile-insignia" src="imagens/characters/black-arms.webp" alt="" width="64" height="80">
        <canvas id="chaos-hero" class="chaos-hero" aria-hidden="true"></canvas>
        <img id="shadow-render" class="shadow-render" src="${superMode ? 'imagens/characters/super-shadow.webp' : 'imagens/characters/shadow-hero.webp'}" alt="" width="800" height="800" fetchpriority="high">
        <figcaption class="shadow-caption"><strong id="shadow-name">${esc(superMode ? 'Super Shadow' : t.featured.title)}</strong><small id="shadow-subtitle">${esc(superMode ? u.superSubtitle : t.featured.subtitle)}</small></figcaption>
        <span class="chaos-sweep" aria-hidden="true"></span>
      </figure>
      <div class="profile-intro">
        <h1 id="profile-title">Zipped</h1>
        <p class="profile-handle">@zippedsz</p>
        <p class="profile-bio">${esc(t.intro)}</p>
        <a class="profile-action" href="#gallery">${esc(u.openGallery)}${icon('arrow')}</a>
        <dl class="profile-facts">${t.fields.map(field => `<div><dt>${esc(field.label)}</dt><dd>${esc(field.value)}</dd></div>`).join('')}</dl>
      </div>
    </section>
    <div id="profile-status" class="profile-status"></div>
    <section class="content-section" aria-labelledby="socials-title"><div class="section-heading"><h2 id="socials-title">${esc(t.socialsTitle)}</h2><span>${icon('signal')}</span></div><div class="social-grid">${staticData.socials.map((social, i) => {
      const handle = social.name === 'Steam' ? social.user : `@${social.user}`;
      return `<a href="${social.url}" class="social-link" target="_blank" rel="noopener noreferrer" aria-label="${esc(social.name)} — ${esc(handle)} (${esc(u.external)})"><span class="social-monogram" aria-hidden="true"><img src="imagens/icons/${socialIcons[i]}.svg" width="20" height="20" alt=""></span><span class="social-info"><strong>${esc(social.name)}</strong><span>${esc(handle)}</span></span>${icon('arrow')}</a>`;
    }).join('')}</div></section>
    <section class="content-section setup-panel" aria-labelledby="setup-title"><div class="section-heading"><h2 id="setup-title">${esc(t.setupTitle)}</h2>${icon('cpu')}</div><dl class="setup-grid">${staticData.setup.map((item, i) => `<div class="setup-item"><dt>${esc(t.setup[i].label)}</dt><dd>${esc(item.value)}</dd></div>`).join('')}</dl></section>
    <details class="content-section profile-details"><summary>${esc(t.directive.label)}</summary><p>${esc(t.directive.value)}</p></details>
    ${status ? `<section class="content-section" aria-labelledby="languages-title"><div class="section-heading"><h2 id="languages-title">${esc(status.languagesTitle)}</h2>${icon('globe')}</div><div class="spoken-languages">${status.languages.map((lang,i) => `<div><div><span>${esc(lang.name)}</span><small>${esc(lang.label)}</small></div><div class="language-meter" role="meter" aria-label="${esc(lang.name)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${parseInt(staticData.languageLevels[i])}" aria-valuetext="${esc(lang.label)}"><span style="width:${staticData.languageLevels[i]}"></span></div></div>`).join('')}</div></section>` : ''}`;
}
export function renderCollection(items, u, gallery = false) {
  return items.map((item, index) => {
    if (item.isEmbed) {
      // Iframes only get a src after the visitor expands a playlist.
      const match = item.embed.match(/src="(https:\/\/open\.spotify\.com\/embed\/[^"<>]+)"/);
      return `<details class="playlist-card"><summary>${icon('music')}<span>${esc(item.name)}</span>${icon('chevron')}</summary><div class="playlist-embed" data-embed="${esc(match?.[1] || '')}" data-title="${esc(item.name)}"></div></details>`;
    }
    const name = gallery ? `${u.photo} ${index + 1}` : item.name;
    const src = gallery ? item : item.image;
    const thumbnail = src.replace('/imagens/', '/imagens/thumbs/');
    return `<button class="image-card ${gallery ? 'gallery-card' : ''}" data-image="${index}" aria-label="${esc(name)}"><span class="image-surface"><img src="${esc(thumbnail)}" alt="${esc(name)}" loading="lazy" decoding="async" width="${gallery ? 640 : 400}" height="${gallery ? 640 : 600}"><span class="image-open">${icon('arrow')}</span></span><span class="image-caption"><strong>${esc(name)}</strong>${item.artist ? `<small>${esc(item.artist)}</small>` : ''}</span></button>`;
  }).join('');
}
export function renderAffinities(t, u, category) {
  const { items, soundtracks } = staticData.affinities[category];
  return `<header class="page-heading"><h1>${esc(t.title)}</h1></header><div class="category-tabs" role="group" aria-label="${esc(t.title)}">${t.categories.map((cat, index) => `<button data-category="${index}" class="category-button" aria-pressed="${index === category}">${icon(staticData.affinities[index].icon)}${esc(cat.name)}</button>`).join('')}</div>${soundtracks ? renderSoundtracks(u) : ''}<div id="affinities-content" class="${items[0]?.isEmbed ? 'playlist-grid' : 'collection-grid'}">${renderCollection(items, u)}</div>`;
}
function renderSoundtracks(u) {
  return `<section class="soundtracks" aria-labelledby="soundtracks-title">
    <div class="section-heading"><h2 id="soundtracks-title">${esc(u.officialSoundtracks)}</h2>${icon('music')}</div>
    <div class="soundtrack-groups">${Object.entries(staticData.soundtracks).map(([type, releases]) => `<div>
      <h3>${esc(u[type])}</h3>
      <ul>${releases.map(({ name, credit, platform, url }) => `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(name)} — ${esc(platform)} (${esc(u.external)})"><span><strong>${esc(name)}</strong><small>${esc(credit)}</small></span><span class="soundtrack-platform">${esc(platform)} ${icon('arrow')}</span></a></li>`).join('')}</ul>
    </div>`).join('')}</div>
  </section>`;
}
export function renderRecords(t, u) {
  return `<header class="page-heading"><h1>${esc(t.title)}</h1></header><div class="records-grid">${t.items.map(item => `<article class="record-card">${icon('records')}<p>${esc(item)}</p></article>`).join('')}</div>`;
}
export function renderGallery(t, u) {
  return `<header class="page-heading"><h1>${esc(t.title)}</h1></header><div class="collection-grid gallery-grid">${renderCollection(staticData.gallery, u, true)}</div>`;
}
export function renderStatus(t, u, activeEmeralds, superMode) {
  const colors = ['#6ee7a0', '#ff6573', '#6c9fff', '#ffda70', '#c595ff', '#67dfe3', '#e5e8f0'];
  return `
    <div class="status-heading"><h2 id="chaos-heading">${esc(t.chaos)}</h2><span class="energy-count" role="status">${activeEmeralds.size}/7</span></div>
    <div class="emeralds" role="group" aria-labelledby="chaos-heading">${colors.map((color, i) => `<button class="emerald" style="--emerald:${color}" data-emerald="${i}" aria-label="${esc(u.chaos)} ${i + 1}" aria-pressed="${activeEmeralds.has(i)}"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 3 12 0 5 7-11 13L1 10Z" fill="currentColor" fill-opacity=".24" stroke="currentColor"/><path d="M1 10h22M6 3l6 20L18 3" stroke="currentColor" stroke-opacity=".6"/></svg></button>`).join('')}</div>
    <div class="chaos-mode"><strong>Super Shadow</strong><span id="super-hint" ${superMode ? 'hidden' : ''}>${esc(u.superHint)}</span><button id="reset-theme" class="reset-theme" ${superMode ? '' : 'hidden'}>${esc(u.reset)}</button></div>`;
}
