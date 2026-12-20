const KEY = 'duesafe_accounts';

export function getAccounts() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export function saveAccount(data) {
  const id = data.user?.id;
  if (!id || !data.token) return;

  const others = getAccounts().filter((a) => a.user?.id !== id);
  localStorage.setItem(KEY, JSON.stringify([data, ...others]));
}

export function removeAccount(id) {
  const rest = getAccounts().filter((a) => a.user?.id !== id);
  localStorage.setItem(KEY, JSON.stringify(rest));
}