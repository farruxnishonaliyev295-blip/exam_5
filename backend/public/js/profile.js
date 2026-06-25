async function initProfilePage() {
  requireAuth();
  layout('profile', 'Profile', 'Update your name and link Telegram with your personal code.');
  const root = el('[data-page-root]');
  root.innerHTML = `
    <div id="message" class="message hidden"></div>
    <section class="split">
      <form id="profile-form" class="panel form-grid">
        <h2>Account</h2>
        <label>Full name <input name="fullName" required minlength="2"></label>
        <label>Email <input name="email" disabled></label>
        <button type="submit">Save changes</button>
      </form>
      <div class="panel">
        <h2>Telegram link</h2>
        <p class="muted">Send this command to the bot to connect your Telegram account.</p>
        <p><strong id="telegram-code"></strong></p>
        <p class="muted">Command: <code id="telegram-command"></code></p>
      </div>
    </section>
  `;

  await loadProfile();
  el('#profile-form').addEventListener('submit', saveProfile);
}

async function loadProfile() {
  setMessage('#message', 'Loading profile...');
  try {
    const user = await api('/users/me');
    localStorage.setItem('currentUser', JSON.stringify(user));
    el('[name="fullName"]').value = user.fullName;
    el('[name="email"]').value = user.email;
    el('#telegram-code').textContent = user.telegramLinkCode || 'No code';
    el('#telegram-command').textContent = `/start ${user.telegramLinkCode || ''}`;
    setMessage('#message', '');
  } catch (error) {
    setMessage('#message', error.message, 'error');
  }
}

async function saveProfile(event) {
  event.preventDefault();
  setMessage('#message', 'Saving profile...');
  try {
    const data = formDataObject(event.currentTarget);
    const user = await api('/users/me', {
      method: 'PATCH',
      body: JSON.stringify({ fullName: data.fullName }),
    });
    localStorage.setItem('currentUser', JSON.stringify(user));
    setMessage('#message', 'Profile updated.', 'success');
  } catch (error) {
    setMessage('#message', error.message, 'error');
  }
}
