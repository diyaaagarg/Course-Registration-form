const KEY = 'crs_auth';
export function setAuthUser(data){ localStorage.setItem(KEY, JSON.stringify(data)); }
export function getAuthUser(){ const s = localStorage.getItem(KEY); return s?JSON.parse(s):null; }
export function logout(){ localStorage.removeItem(KEY); }
