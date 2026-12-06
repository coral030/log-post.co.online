'use strict';
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function showPage(name) {
  $$('.page').forEach(page => page.classList.toggle('active', page.id === 'page-' + name));
  $$('.nav-link').forEach(link => link.classList.toggle('active', link.dataset.page === name));
  window.scrollTo({top: 0, behavior: 'smooth'});
}
$$('[data-page]').forEach(button => button.addEventListener('click', () => showPage(button.dataset.page)));
$$('[data-go]').forEach(button => button.addEventListener('click', () => showPage(button.dataset.go)));
$('#open-customize').addEventListener('click', () => showPage('customize'));

$('#post-form').addEventListener('submit', event => {
  event.preventDefault();
  const field = $('#post-text');
  const message = field.value.trim();
  if (!message) return;
  const article = document.createElement('article');
  article.className = 'post card';
  const author = document.createElement('div');
  author.className = 'post-author';
  author.innerHTML = '<div class="mini-avatar">✿</div><div><b>yourname</b><div class="tiny-note muted">just now · your space</div></div>';
  const paragraph = document.createElement('p');
  paragraph.textContent = message;
  const actions = document.createElement('div');
  actions.className = 'post-actions';
  const like = document.createElement('button');
  like.className = 'text-button like-button';
  like.textContent = '♡ Like';
  like.addEventListener('click', () => { like.textContent = like.textContent.startsWith('♡') ? '♥ Liked' : '♡ Like'; });
  actions.append(like);
  article.append(author, paragraph, actions);
  $('#post-list').prepend(article);
  field.value = '';
});
$$('.like-button').forEach(button => button.addEventListener('click', () => {
  button.textContent = button.textContent.startsWith('♡') ? '♥ Liked' : '♡ Like';
}));

let optionCount = 2;
$('#add-option').addEventListener('click', () => {
  optionCount += 1;
  const label = document.createElement('label');
  label.htmlFor = 'poll-option-' + optionCount;
  label.textContent = 'Option ' + optionCount;
  const input = document.createElement('input');
  input.id = label.htmlFor;
  input.className = 'poll-option';
  input.placeholder = 'Add an option';
  $('#poll-options').append(label, input);
});
$('#poll-form').addEventListener('submit', event => {
  event.preventDefault();
  const question = $('#poll-question').value.trim() || 'Untitled poll';
  const choices = $$('.poll-option').map(input => input.value.trim()).filter(Boolean);
  const preview = $('#poll-preview');
  preview.replaceChildren();
  const heading = document.createElement('h3');
  heading.textContent = question;
  preview.append(heading);
  choices.forEach(choice => {
    const row = document.createElement('div');
    row.className = 'poll-choice';
    row.textContent = '○  ' + choice;
    preview.append(row);
  });
  const mediaCount = $('#poll-media').files.length;
  if (mediaCount) {
    const note = document.createElement('p');
    note.className = 'tiny-note muted';
    note.textContent = mediaCount + ' media attachment(s) selected for this local preview.';
    preview.append(note);
  }
});

function applySettings(settings) {
  document.documentElement.style.setProperty('--accent', settings.accent);
  document.documentElement.style.setProperty('--bg', settings.background);
  document.documentElement.style.setProperty('--card', settings.card);
  $('#profile-name').textContent = settings.name || 'yourname';
  $('#profile-bio').textContent = settings.bio || '';
  $('#display-name-input').value = settings.name || '';
  $('#bio-input').value = settings.bio || '';
  $('#accent-picker').value = settings.accent;
  $('#background-picker').value = settings.background;
  $('#card-picker').value = settings.card;
  $('#cursor-picker').value = settings.cursor || 'default';
  document.body.style.cursor = settings.cursor || 'default';
  renderTags('#interest-list', settings.interests, ['Anime','Manga','Music','Art']);
  renderTags('#social-list', settings.socials, ['Instagram','YouTube','Pinterest']);
}
function renderTags(selector, text, fallback) {
  const values = (text || '').split(',').map(item => item.trim()).filter(Boolean);
  const list = $(selector);
  list.replaceChildren();
  (values.length ? values : fallback).forEach(value => {
    const span = document.createElement('span');
    span.textContent = value;
    list.append(span);
  });
}
function readSettings() {
  return {
    accent: $('#accent-picker').value,
    background: $('#background-picker').value,
    card: $('#card-picker').value,
    name: $('#display-name-input').value.trim(),
    bio: $('#bio-input').value.trim(),
    interests: $('#interests-input').value,
    socials: $('#socials-input').value,
    cursor: $('#cursor-picker').value
  };
}
['accent-picker','background-picker','card-picker'].forEach(id => {
  $('#' + id).addEventListener('input', () => applySettings(readSettings()));
});
$('#display-name-input').addEventListener('input', () => $('#profile-name').textContent = $('#display-name-input').value || 'yourname');
$('#bio-input').addEventListener('input', () => $('#profile-bio').textContent = $('#bio-input').value);
$('#interests-input').addEventListener('input', () => renderTags('#interest-list', $('#interests-input').value, []));
$('#socials-input').addEventListener('input', () => renderTags('#social-list', $('#socials-input').value, []));
$('#cursor-picker').addEventListener('change', () => document.body.style.cursor = $('#cursor-picker').value);

$('#background-upload').addEventListener('change', event => {
  const file = event.target.files && event.target.files[0];
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = () => {
    $('#profile-cover').style.backgroundImage = 'linear-gradient(#0001,#0001),url("' + reader.result + '")';
    $('#profile-cover').style.backgroundSize = 'cover';
    $('#profile-cover').style.backgroundPosition = 'center';
  };
  reader.readAsDataURL(file);
});
$('#save-settings').addEventListener('click', () => {
  try {
    localStorage.setItem('lpo-settings', JSON.stringify(readSettings()));
    alert('Your settings were saved in this browser!');
  } catch (error) {
    alert('These settings could not be saved. Try a smaller background image or reset the preview.');
  }
});
$('#reset-settings').addEventListener('click', () => {
  localStorage.removeItem('lpo-settings');
  $('#interests-input').value = 'Anime, Manga, Music, Art';
  $('#socials-input').value = 'Instagram, YouTube, Pinterest';
  applySettings({accent:'#9b79d5',background:'#f5f1fa',card:'#ffffff',name:'yourname',bio:'hello! welcome to my page. i like music, art, anime, and making things ✧',interests:'Anime, Manga, Music, Art',socials:'Instagram, YouTube, Pinterest',cursor:'default'});
  $('#profile-cover').style.backgroundImage = '';
});
$('#new-community').addEventListener('click', () => alert('Community creation will be added when accounts and the database are connected.'));

try {
  const saved = JSON.parse(localStorage.getItem('lpo-settings') || 'null');
  if (saved) {
    applySettings(saved);
    $('#interests-input').value = saved.interests || '';
    $('#socials-input').value = saved.socials || '';
  }
} catch (error) {
  console.warn('Could not load saved preview settings.');
}
console.log('Log Post Online preview loaded ✦');
