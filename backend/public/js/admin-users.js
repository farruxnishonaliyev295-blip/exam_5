async function initAdminUsersPage() {
  requireAuth('ADMIN');
  layout('admin-users', 'Admin users', 'Review accounts, block access, and soft-delete users while keeping history.');
  el('[data-page-root]').innerHTML = `
    <section class="panel">
      <form id="users-search" class="toolbar">
        <label>Search users <input name="search" placeholder="name or email"></label>
        <button type="submit">Search</button>
      </form>
      <div id="message" class="message hidden"></div>
    </section>
    <section class="panel table-wrap">
      <table>
        <thead>
          <tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th></tr>
        </thead>
        <tbody id="users-table"></tbody>
      </table>
    </section>
  `;
  el('#users-search').addEventListener('submit', (event) => {
    event.preventDefault();
    loadUsers(new URLSearchParams(formDataObject(event.currentTarget)));
  });
  await loadUsers();
}

async function loadUsers(params = new URLSearchParams()) {
  setMessage('#message', 'Loading users...');
  try {
    const users = await api(`/users?${params.toString()}`);
    el('#users-table').innerHTML = users.length
      ? users.map((user) => `
        <tr>
          <td>${user.fullName}</td>
          <td>${user.email}</td>
          <td><span class="badge">${user.role}</span></td>
          <td>${userStatus(user)}</td>
          <td class="actions">
            <button type="button" data-block="${user.id}" ${user.isBlocked || user.isDeleted ? 'disabled' : ''}>Block</button>
            <button type="button" class="danger" data-delete="${user.id}" ${user.isDeleted ? 'disabled' : ''}>Delete</button>
          </td>
        </tr>
      `).join('')
      : '<tr><td colspan="5">No users found.</td></tr>';
    el('#users-table').querySelectorAll('[data-block]').forEach((button) => {
      button.addEventListener('click', () => blockUser(button.dataset.block));
    });
    el('#users-table').querySelectorAll('[data-delete]').forEach((button) => {
      button.addEventListener('click', () => deleteUser(button.dataset.delete));
    });
    setMessage('#message', '');
  } catch (error) {
    setMessage('#message', error.message, 'error');
  }
}

function userStatus(user) {
  if (user.isDeleted) return '<span class="badge danger">Deleted</span>';
  if (user.isBlocked) return '<span class="badge danger">Blocked</span>';
  if (!user.isActive) return '<span class="badge warn">Inactive</span>';
  return '<span class="badge">Active</span>';
}

async function blockUser(id) {
  if (!confirm('Block this user?')) return;
  try {
    await api(`/users/${id}/block`, { method: 'PATCH' });
    await loadUsers();
  } catch (error) {
    setMessage('#message', error.message, 'error');
  }
}

async function deleteUser(id) {
  if (!confirm('Soft-delete this user? Borrow history will stay.')) return;
  try {
    await api(`/users/${id}`, { method: 'DELETE' });
    await loadUsers();
  } catch (error) {
    setMessage('#message', error.message, 'error');
  }
}
