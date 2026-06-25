async function initAdminBorrowsPage() {
  requireAuth('ADMIN');
  layout('admin-borrows', 'Borrow records', 'Read-only history for all library loans.');
  el('[data-page-root]').innerHTML = `
    <section class="panel">
      <form id="borrow-filters" class="toolbar">
        <label>Status
          <select name="status">
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="returned">Returned</option>
          </select>
        </label>
        <label>User ID <input name="userId" inputmode="numeric"></label>
        <label>Book ID <input name="bookId" inputmode="numeric"></label>
        <button type="submit">Filter</button>
      </form>
      <div id="message" class="message hidden"></div>
    </section>
    <section class="panel table-wrap">
      <table>
        <thead>
          <tr><th>ID</th><th>User</th><th>Book</th><th>Borrowed</th><th>Returned</th></tr>
        </thead>
        <tbody id="borrows-table"></tbody>
      </table>
    </section>
  `;
  el('#borrow-filters').addEventListener('submit', (event) => {
    event.preventDefault();
    const params = new URLSearchParams(formDataObject(event.currentTarget));
    loadAdminBorrows(params);
  });
  await loadAdminBorrows();
}

async function loadAdminBorrows(params = new URLSearchParams()) {
  setMessage('#message', 'Loading borrow records...');
  try {
    const rows = await api(`/borrows?${params.toString()}`);
    el('#borrows-table').innerHTML = rows.length
      ? rows.map((borrow) => `
        <tr>
          <td>${borrow.id}</td>
          <td>${borrow.user?.fullName || borrow.userId}<br><span class="muted">${borrow.user?.email || ''}</span></td>
          <td>${borrow.book?.title || borrow.bookId}</td>
          <td>${fmtDate(borrow.borrowedAt)}</td>
          <td>${borrow.returnedAt ? fmtDate(borrow.returnedAt) : '<span class="badge warn">Active</span>'}</td>
        </tr>
      `).join('')
      : '<tr><td colspan="5">No borrow records found.</td></tr>';
    setMessage('#message', '');
  } catch (error) {
    setMessage('#message', error.message, 'error');
  }
}
