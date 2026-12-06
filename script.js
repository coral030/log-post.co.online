
'use strict';

// LOG-POST.co.online

const themeButton = document.querySelector('#theme-toggle');
const postForm = document.querySelector('#post-form');
const postText = document.querySelector('#post-text');
const postList = document.querySelector('#post-list');

// Light and dark mode
themeButton.addEventListener('click', () => {
  document.body.classList.toggle('dark');

  const darkMode = document.body.classList.contains('dark');

  themeButton.textContent = darkMode
    ? '☀️ Switch Theme'
    : '🌙 Switch Theme';
});

// Create posts
postForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const message = postText.value.trim();

  if (!message) return;

  const post = document.createElement('article');

  const content = document.createElement('p');
  content.textContent = message;

  const likeButton = document.createElement('button');
  likeButton.textContent = '♡ Like';

  let likes = 0;

  likeButton.addEventListener('click', () => {
    likes++;
    likeButton.textContent = `♥ ${likes} Likes`;
  });

  post.appendChild(content);
  post.appendChild(likeButton);

  postList.appendChild(post);

  postText.value = '';
});

console.log('LOG-POST is ready! ✨');
