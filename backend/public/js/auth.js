async function initLogin() {
  const form = el('#login-form');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    setMessage('#message', 'Signing in...');
    form.querySelector('button').disabled = true;
    try {
      const data = await api('/auth/login', {
        method: 'POST',
        body: JSON.stringify(formDataObject(form)),
      });
      setSession(data.accessToken, data.user);
      location.href = data.user.role === 'ADMIN' ? '/pages/admin/books' : '/pages/books';
    } catch (error) {
      setMessage('#message', error.message, 'error');
    } finally {
      form.querySelector('button').disabled = false;
    }
  });
}

async function initRegister() {
  const form = el('#register-form');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    setMessage('#message', 'Creating account...');
    form.querySelector('button').disabled = true;
    try {
      const data = await api('/auth/register', {
        method: 'POST',
        body: JSON.stringify(formDataObject(form)),
      });
      setMessage('#message', data.message, 'success');
      form.reset();
    } catch (error) {
      setMessage('#message', error.message, 'error');
    } finally {
      form.querySelector('button').disabled = false;
    }
  });
}

async function initActivate() {
  const params = new URLSearchParams(location.search);
  const token = params.get('token');
  if (!token) {
    setMessage('#message', 'Activation token is missing.', 'error');
    return;
  }

  try {
    const data = await api(`/auth/activate?token=${encodeURIComponent(token)}`);
    setMessage('#message', data.message, 'success');
  } catch (error) {
    setMessage('#message', error.message, 'error');
  }
}
