const AUTH_KEY = 'imp_users';
const SESSION_KEY = 'imp_session';

function getUsers() {
  return JSON.parse(localStorage.getItem(AUTH_KEY) || '[]');
}

function saveUsers(users) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(users));
}

function getCurrentUser() {
  const cpf = localStorage.getItem(SESSION_KEY);
  if (!cpf) return null;
  return getUsers().find(u => u.cpf === cpf) || null;
}

function isLoggedIn() {
  return getCurrentUser() !== null;
}

function register({ nome, cpf, email, telefone, senha }) {
  const users = getUsers();
  if (users.find(u => u.cpf === cpf)) return { ok: false, msg: 'CPF já cadastrado.' };
  if (users.find(u => u.email === email)) return { ok: false, msg: 'E-mail já cadastrado.' };
  users.push({ nome, cpf, email, telefone, senha, criadoEm: new Date().toISOString() });
  saveUsers(users);
  localStorage.setItem(SESSION_KEY, cpf);
  return { ok: true };
}

function login(cpf, senha) {
  const user = getUsers().find(u => u.cpf === cpf && u.senha === senha);
  if (!user) return { ok: false, msg: 'CPF ou senha incorretos.' };
  localStorage.setItem(SESSION_KEY, cpf);
  return { ok: true, user };
}

function logout() {
  localStorage.removeItem(SESSION_KEY);
  window.location.href = 'login.html';
}

function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = 'login.html?redirect=' + encodeURIComponent(window.location.pathname);
  }
}

function formatCPF(value) {
  return value.replace(/\D/g, '')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
    .slice(0, 14);
}

function formatTelefone(value) {
  return value.replace(/\D/g, '')
    .replace(/(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d{1,4})$/, '$1-$2')
    .slice(0, 15);
}
