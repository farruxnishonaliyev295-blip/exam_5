const API_BASE = localStorage.getItem('apiBase') || '/api';

function token() {
  return localStorage.getItem('accessToken');
}

function currentUser() {
  const raw = localStorage.getItem('currentUser');
  return raw ? JSON.parse(raw) : null;
}

function setSession(accessToken, user) {
  localStorage.setItem('accessToken', accessToken);
  localStorage.setItem('currentUser', JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('currentUser');
}

async function api(path, options = {}) {
  const headers = options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' };
  if (token()) {
    headers.Authorization = `Bearer ${token()}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { ...headers, ...(options.headers || {}) },
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || payload.success === false) {
    const message = Array.isArray(payload.message)
      ? payload.message.join(', ')
      : payload.message || `Request failed with ${response.status}`;
    throw new Error(message);
  }
  return payload.data;
}

function el(selector) {
  return document.querySelector(selector);
}

function setMessage(selector, message, type = '') {
  const node = el(selector);
  if (!node) return;
  node.className = `message ${type}`.trim();
  node.textContent = message || '';
  node.classList.toggle('hidden', !message);
}

function formDataObject(form) {
  return Object.fromEntries(new FormData(form).entries());
}

function requireAuth(role) {
  const user = currentUser();
  if (!token() || !user) {
    location.href = '/pages/login';
    return null;
  }
  if (role && user.role !== role) {
    location.href = user.role === 'ADMIN' ? '/pages/admin/books' : '/pages/books';
    return null;
  }
  return user;
}

function renderNav(active) {
  const user = currentUser();
  const nav = document.querySelector('[data-nav]');
  if (!nav) return;

  const memberLinks = `
    <a class="${active === 'books' ? 'active' : ''}" href="/pages/books">Books</a>
    <a class="${active === 'my-books' ? 'active' : ''}" href="/pages/my-books">My books</a>
    <a class="${active === 'profile' ? 'active' : ''}" href="/pages/profile">Profile</a>
  `;
  const adminLinks = `
    <a class="${active === 'admin-books' ? 'active' : ''}" href="/pages/admin/books">Admin books</a>
    <a class="${active === 'admin-users' ? 'active' : ''}" href="/pages/admin/users">Admin users</a>
    <a class="${active === 'admin-borrows' ? 'active' : ''}" href="/pages/admin/borrows">Borrow records</a>
  `;

  nav.innerHTML = `
    ${user ? (user.role === 'ADMIN' ? adminLinks : memberLinks) : '<a class="active" href="/pages/books">Books</a>'}
    ${user ? '<button type="button" data-logout>Log out</button>' : '<a href="/pages/login">Log in</a><a href="/pages/register">Register</a>'}
  `;

  const logout = nav.querySelector('[data-logout]');
  if (logout) {
    logout.addEventListener('click', () => {
      clearSession();
      location.href = '/pages/login';
    });
  }
}

function layout(active, title, subtitle) {
  document.body.insertAdjacentHTML(
    'afterbegin',
    `<div class="shell">
      <aside class="sidebar">
        <p class="brand">Smart Library</p>
        <div class="brand-subtitle">Borrow desk and catalog</div>
        <nav class="nav" data-nav></nav>
      </aside>
      <main class="main">
        <div class="topbar">
          <div>
            <div class="eyebrow">${active.replace('-', ' ')}</div>
            <h1>${title}</h1>
            ${subtitle ? `<p class="muted">${subtitle}</p>` : ''}
          </div>
        </div>
        <div data-page-root></div>
      </main>
    </div>`,
  );
  renderNav(active);
}

function fmtDate(value) {
  return value ? new Date(value).toLocaleString() : '-';
}

function coverHtml(book) {
  if (book.coverImage) {
    return `<img src="${book.coverImage}" alt="${book.title} cover">`;
  }
  return book.title.slice(0, 2).toUpperCase();
}
