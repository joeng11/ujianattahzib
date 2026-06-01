// ============================================================
//  KONFIGURASI SUPABASE
//  Ganti SUPABASE_URL dan SUPABASE_KEY dengan milik Anda
//  Dapatkan di: https://supabase.com → Project Settings → API
// ============================================================
const SUPABASE_URL = 'https://wpaaudvarinwfogyfwok.supabase.co';
const SUPABASE_KEY = 'sb_publishable_Hk-KL75ErrtD56UHSkuMYQ_6ea_gkB9';

// ============================================================
//  SUPABASE CLIENT — wrapper fetch sederhana
// ============================================================
const sb = {
  headers: {
    'Content-Type': 'application/json',
    'apikey': SUPABASE_KEY,
    'Authorization': 'Bearer ' + SUPABASE_KEY,
    'Prefer': 'return=representation'
  },

  // SELECT
  async select(table, query = '') {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}${query}`, {
      headers: this.headers
    });
    if (!res.ok) throw await res.json();
    return res.json();
  },

  // INSERT
  async insert(table, data) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
      method: 'POST',
      headers: this.headers,
      body: JSON.stringify(data)
    });
    if (!res.ok) throw await res.json();
    return res.json();
  },

  // UPDATE
  async update(table, query, data) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}${query}`, {
      method: 'PATCH',
      headers: this.headers,
      body: JSON.stringify(data)
    });
    if (!res.ok) throw await res.json();
    return res.json();
  },

  // DELETE
  async delete(table, query) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}${query}`, {
      method: 'DELETE',
      headers: this.headers
    });
    if (!res.ok) throw await res.json();
    return res.json();
  },

  // LOGIN — cek username & password di tabel users
  async login(username, password) {
    const rows = await this.select('users',
      `?username=eq.${encodeURIComponent(username)}&password=eq.${encodeURIComponent(password)}&select=id,username,name,role,kelas,nis`
    );
    return rows.length ? rows[0] : null;
  }
};

// ============================================================
//  SESSION — simpan user login di sessionStorage (bukan data)
// ============================================================
const Session = {
  set(user) { sessionStorage.setItem('masUser', JSON.stringify(user)); },
  get()     { return JSON.parse(sessionStorage.getItem('masUser') || 'null'); },
  clear()   { sessionStorage.clear(); },
  check(redirectTo = '../index.html') {
    if (!this.get()) { window.location.href = redirectTo; return false; }
    return true;
  }
};
