const searchForm = document.getElementById('searchForm');
const usernameInput = document.getElementById('usernameInput');
const messageEl = document.getElementById('message');
const loaderEl = document.getElementById('loader');
const profileCard = document.getElementById('profileCard');

const avatarEl = document.getElementById('avatar');
const nameEl = document.getElementById('name');
const usernameEl = document.getElementById('username');
const profileLinkEl = document.getElementById('profileLink');
const bioEl = document.getElementById('bio');
const reposEl = document.getElementById('repos');
const followersEl = document.getElementById('followers');
const followingEl = document.getElementById('following');
const locationEl = document.getElementById('location');
const companyEl = document.getElementById('company');
const joinedEl = document.getElementById('joined');

searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const username = usernameInput.value.trim();

  if (!username) {
    showMessage('Please enter a GitHub username.');
    return;
  }

  fetchGitHubUser(username);
});

async function fetchGitHubUser(username) {
  clearMessage();
  profileCard.classList.add('hidden');
  loaderEl.classList.remove('hidden');

  try {
    const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`);

    if (response.status === 404) {
      throw new Error('User not found. Please check the username and try again.');
    }

    if (!response.ok) {
      throw new Error('Something went wrong. Please try again later.');
    }

    const data = await response.json();
    renderProfile(data);

  } catch (error) {
    showMessage(error.message);
  } finally {
    loaderEl.classList.add('hidden');
  }
}

function renderProfile(user) {
  avatarEl.src = user.avatar_url;
  avatarEl.alt = `${user.login} avatar`;

  nameEl.textContent = user.name || user.login;
  usernameEl.textContent = user.login;
  profileLinkEl.href = user.html_url;

  bioEl.textContent = user.bio || 'This user has not added a bio yet.';

  reposEl.textContent = user.public_repos ?? 0;
  followersEl.textContent = user.followers ?? 0;
  followingEl.textContent = user.following ?? 0;

  locationEl.textContent = `📍 ${user.location || 'Not specified'}`;
  companyEl.textContent = `🏢 ${user.company || 'Not specified'}`;

  const joinedDate = new Date(user.created_at);
  const formattedDate = joinedDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
  });
  joinedEl.textContent = `📅 Joined ${formattedDate}`;

  profileCard.classList.remove('hidden');
}

function showMessage(text) {
  messageEl.textContent = text;
}

function clearMessage() {
  messageEl.textContent = '';
}