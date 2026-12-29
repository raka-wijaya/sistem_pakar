'use client';

import { useState } from 'react';
import {
  DAFTAR_GEJALA_DEFAULT,
  DAFTAR_KERUSAKAN_DEFAULT,
  DAFTAR_ATURAN_DEFAULT,
} from '@/lib/knowledge-base';
import { Gejala, Kerusakan, Aturan } from '@/lib/types';
import {
  Plus,
  Trash2,
  Database,
  Lock,
  LogOut,
  ShieldCheck,
  UserPlus,
  LogIn,
  CheckCircle2,
} from 'lucide-react';

interface AdminAccount {
  username: string;
  name: string;
  password: string;
}

const DEFAULT_ADMINS: AdminAccount[] = [
  { username: 'admin', name: 'Administrator Pakar', password: 'admin123' },
];

export default function AdminPage() {
  // Mode autentikasi: login atau register
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const activeSession = sessionStorage.getItem('admin_session');
      if (activeSession) {
        try {
          return Boolean(JSON.parse(activeSession));
        } catch (e) {
          console.error(e);
        }
      }
    }
    return false;
  });
  const [currentAdminName, setCurrentAdminName] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const activeSession = sessionStorage.getItem('admin_session');
      if (activeSession) {
        try {
          const sessionData = JSON.parse(activeSession);
          return sessionData.name || sessionData.username || '';
        } catch (e) {
          console.error(e);
        }
      }
    }
    return '';
  });

  // Form states untuk login
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // Form states untuk register
  const [regName, setRegName] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');

  // Notifikasi error & sukses
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  // Akun tersimpan (menggunakan localStorage dengan default admin)
  const [admins, setAdmins] = useState<AdminAccount[]>(() => {
    if (typeof window !== 'undefined') {
      const storedAdmins = localStorage.getItem('sistem_pakar_admins');
      if (storedAdmins) {
        try {
          const parsed = JSON.parse(storedAdmins);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        } catch (e) {
          console.error(e);
        }
      }
    }
    return DEFAULT_ADMINS;
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    const matched = admins.find(
      (a) => a.username.toLowerCase() === username.trim().toLowerCase() && a.password === password
    );

    if (matched) {
      setIsAuthenticated(true);
      setCurrentAdminName(matched.name);
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('admin_session', JSON.stringify({ username: matched.username, name: matched.name }));
      }
    } else {
      setAuthError('Username atau password salah!');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (regPassword !== regConfirmPassword) {
      setAuthError('Konfirmasi password tidak cocok!');
      return;
    }

    if (regPassword.length < 5) {
      setAuthError('Password minimal harus 5 karakter!');
      return;
    }

    const exists = admins.some(
      (a) => a.username.toLowerCase() === regUsername.trim().toLowerCase()
    );

    if (exists) {
      setAuthError(`Username "${regUsername}" sudah terdaftar. Silakan pilih username lain.`);
      return;
    }

    const newAdmin: AdminAccount = {
      username: regUsername.trim(),
      name: regName.trim(),
      password: regPassword,
    };

    const updated = [...admins, newAdmin];
    setAdmins(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('sistem_pakar_admins', JSON.stringify(updated));
    }

    setAuthSuccess('Registrasi admin baru berhasil! Silakan login dengan akun Anda.');
    setAuthMode('login');
    setUsername(newAdmin.username);
    setPassword('');
    setRegName('');
    setRegUsername('');
    setRegPassword('');
    setRegConfirmPassword('');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentAdminName('');
    setUsername('');
    setPassword('');
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('admin_session');
    }
  };

  // State Konten Manajemen Pakar
  const [activeTab, setActiveTab] = useState<'dashboard' | 'gejala' | 'kerusakan' | 'aturan'>('dashboard');
  const [gejalaList, setGejalaList] = useState<Gejala[]>(DAFTAR_GEJALA_DEFAULT);
  const [kerusakanList] = useState<Kerusakan[]>(DAFTAR_KERUSAKAN_DEFAULT);
  const [aturanList] = useState<Aturan[]>(DAFTAR_ATURAN_DEFAULT);

  // Form states untuk penambahan gejala
  const [modalGejala, setModalGejala] = useState(false);
  const [newKodeG, setNewKodeG] = useState('');
  const [newNamaG, setNewNamaG] = useState('');
  const [newKatG, setNewKatG] = useState<Gejala['kategori']>('daya');

  const handleAddGejala = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKodeG || !newNamaG) return;
    const newG: Gejala = {
      id: Date.now(),
      kode: newKodeG.toUpperCase(),
      nama: newNamaG,
      kategori: newKatG,
      aktif: true,
    };
    setGejalaList([...gejalaList, newG]);
    setNewKodeG('');
    setNewNamaG('');
    setModalGejala(false);
  };

  const handleDeleteGejala = (kode: string) => {
    if (confirm(`Hapus gejala ${kode}?`)) {
      setGejalaList(gejalaList.filter((g) => g.kode !== kode));
    }
  };

  // Tampilan Gerbang Autentikasi (Login / Register)
  if (!isAuthenticated) {
    return (
      <div className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center px-4 py-12">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          
          {/* Header Portal */}
          <div className="flex flex-col items-center text-center space-y-2 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100">
              {authMode === 'login' ? <Lock className="h-6 w-6" /> : <UserPlus className="h-6 w-6" />}
            </div>
            <h1 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              {authMode === 'login' ? 'Portal Masuk Admin' : 'Registrasi Akun Admin'}
            </h1>
            <p className="text-xs text-zinc-500">
              {authMode === 'login'
                ? 'Kelola basis pengetahuan (gejala, kerusakan, aturan inferensi).'
                : 'Daftarkan admin baru untuk mengelola sistem pakar.'}
            </p>
          </div>

          {/* Switch Tab: Login / Register */}
          <div className="grid grid-cols-2 p-1 mb-6 rounded-lg bg-zinc-100 dark:bg-zinc-800/80 text-xs font-medium">
            <button
              type="button"
              onClick={() => {
                setAuthMode('login');
                setAuthError('');
                setAuthSuccess('');
              }}
              className={`flex items-center justify-center gap-1.5 py-1.5 rounded-md transition-all ${
                authMode === 'login'
                  ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-900 dark:text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400'
              }`}
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>Login</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode('register');
                setAuthError('');
                setAuthSuccess('');
              }}
              className={`flex items-center justify-center gap-1.5 py-1.5 rounded-md transition-all ${
                authMode === 'register'
                  ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-900 dark:text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400'
              }`}
            >
              <UserPlus className="h-3.5 w-3.5" />
              <span>Daftar Baru</span>
            </button>
          </div>

          {/* Pesan Kesalahan */}
          {authError && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-600 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-400">
              {authError}
            </div>
          )}

          {/* Pesan Sukses */}
          {authSuccess && (
            <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{authSuccess}</span>
            </div>
          )}

          {/* Form Login */}
          {authMode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Username
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Masukkan username"
                  className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-zinc-900 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 dark:bg-zinc-100 dark:text-zinc-900"
              >
                Masuk ke Panel Admin
              </button>
            </form>
          )}

          {/* Form Register */}
          {authMode === 'register' && (
            <form onSubmit={handleRegister} className="space-y-3.5">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Nama Lengkap Admin
                </label>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Contoh: Salendra (Teknisi)"
                  className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Username Akun
                </label>
                <input
                  type="text"
                  required
                  value={regUsername}
                  onChange={(e) => setRegUsername(e.target.value)}
                  placeholder="Username untuk login"
                  className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="Minimal 5 karakter"
                  className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Konfirmasi Password
                </label>
                <input
                  type="password"
                  required
                  value={regConfirmPassword}
                  onChange={(e) => setRegConfirmPassword(e.target.value)}
                  placeholder="Ulangi password"
                  className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-zinc-900 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 dark:bg-zinc-100 dark:text-zinc-900 mt-2"
              >
                Daftarkan Admin
              </button>
            </form>
          )}

        </div>
      </div>
    );
  }

  // Tampilan Dashboard Admin setelah login sukses
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      {/* Header Admin */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 pb-5 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 flex items-center gap-1">
              <ShieldCheck className="h-3 w-3" />
              Sesi: {currentAdminName || 'Admin'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mt-1">
            Manajemen Basis Pengetahuan
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-xs text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5 border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 rounded-lg">
            <Database className="h-3.5 w-3.5 text-zinc-600 dark:text-zinc-400" />
            <span>Mode Aktif: Database MySQL</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-100 dark:border-red-900/40 dark:bg-red-950/40 dark:text-red-400"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Keluar</span>
          </button>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-800 gap-6 text-sm font-medium">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`pb-3 transition-colors ${
            activeTab === 'dashboard'
              ? 'border-b-2 border-zinc-900 text-zinc-900 dark:border-zinc-100 dark:text-zinc-100'
              : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400'
          }`}
        >
          Ringkasan Statistik
        </button>
        <button
          onClick={() => setActiveTab('gejala')}
          className={`pb-3 transition-colors ${
            activeTab === 'gejala'
              ? 'border-b-2 border-zinc-900 text-zinc-900 dark:border-zinc-100 dark:text-zinc-100'
              : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400'
          }`}
        >
          Data Gejala ({gejalaList.length})
        </button>
        <button
          onClick={() => setActiveTab('kerusakan')}
          className={`pb-3 transition-colors ${
            activeTab === 'kerusakan'
              ? 'border-b-2 border-zinc-900 text-zinc-900 dark:border-zinc-100 dark:text-zinc-100'
              : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400'
          }`}
        >
          Data Kerusakan ({kerusakanList.length})
        </button>
        <button
          onClick={() => setActiveTab('aturan')}
          className={`pb-3 transition-colors ${
            activeTab === 'aturan'
              ? 'border-b-2 border-zinc-900 text-zinc-900 dark:border-zinc-100 dark:text-zinc-100'
              : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400'
          }`}
        >
          Aturan IF-THEN ({aturanList.length})
        </button>
      </div>

      {/* Tab: Dashboard */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 space-y-1">
              <span className="text-xs text-zinc-600 dark:text-zinc-400 font-mono uppercase">Total Gejala Terdaftar</span>
              <div className="text-3xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100">{gejalaList.length}</div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">Siap digunakan pada mesin inferensi.</p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 space-y-1">
              <span className="text-xs text-zinc-600 dark:text-zinc-400 font-mono uppercase">Jenis Kerusakan</span>
              <div className="text-3xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100">{kerusakanList.length}</div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">Klasifikasi hardware laptop terdefinisi.</p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 space-y-1">
              <span className="text-xs text-zinc-600 dark:text-zinc-400 font-mono uppercase">Aturan Penalaran</span>
              <div className="text-3xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100">{aturanList.length}</div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">Relasi kondisi AND dan kesimpulan.</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Gejala */}
      {activeTab === 'gejala' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <p className="text-xs text-zinc-500">Kelola daftar gejala awal untuk diagnosis.</p>
            <button
              onClick={() => setModalGejala(!modalGejala)}
              className="btn-tactile h-8 px-3 text-xs bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Tambah Gejala</span>
            </button>
          </div>

          {modalGejala && (
            <form onSubmit={handleAddGejala} className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50 space-y-3">
              <h4 className="text-xs font-semibold">Tambah Gejala Baru</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="Kode (contoh: G21)"
                  value={newKodeG}
                  onChange={(e) => setNewKodeG(e.target.value)}
                  className="rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-1.5 text-xs font-mono"
                  required
                />
                <select
                  value={newKatG}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                    setNewKatG(e.target.value as Gejala['kategori'])
                  }
                  className="rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-1.5 text-xs"
                >
                  <option value="daya">Kelistrikan & Daya</option>
                  <option value="baterai">Baterai</option>
                  <option value="layar">Layar Display</option>
                  <option value="suhu">Termal & Suhu</option>
                  <option value="performa">Performa & RAM</option>
                  <option value="penyimpanan">Penyimpanan SSD/HDD</option>
                </select>
                <input
                  type="text"
                  placeholder="Deskripsi nama gejala..."
                  value={newNamaG}
                  onChange={(e) => setNewNamaG(e.target.value)}
                  className="rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-1.5 text-xs"
                  required
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalGejala(false)}
                  className="btn-tactile h-8 px-3 text-xs border border-zinc-300"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="btn-tactile h-8 px-3 text-xs bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                >
                  Simpan Gejala
                </button>
              </div>
            </form>
          )}

          <div className="rounded-xl border border-zinc-200 bg-white overflow-hidden dark:border-zinc-800 dark:bg-zinc-900">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 text-zinc-500 uppercase font-mono">
                  <tr>
                    <th className="py-3 px-4">Kode</th>
                    <th className="py-3 px-4">Kategori</th>
                    <th className="py-3 px-4">Nama Gejala</th>
                    <th className="py-3 px-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {gejalaList.map((g) => (
                    <tr key={g.kode} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30">
                      <td className="py-2.5 px-4 font-mono font-semibold">{g.kode}</td>
                      <td className="py-2.5 px-4 capitalize">{g.kategori}</td>
                      <td className="py-2.5 px-4 text-zinc-800 dark:text-zinc-200">{g.nama}</td>
                      <td className="py-2.5 px-4 text-right">
                        <button
                          onClick={() => handleDeleteGejala(g.kode)}
                          className="text-red-500 hover:text-red-700 p-1"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Kerusakan */}
      {activeTab === 'kerusakan' && (
        <div className="space-y-4">
          <p className="text-xs text-zinc-500">Daftar entitas kerusakan dan panduan solusinya.</p>
          <div className="space-y-3">
            {kerusakanList.map((k) => (
              <div key={k.kode} className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300">
                      {k.kode}
                    </span>
                    <h4 className="text-sm font-semibold">{k.nama}</h4>
                  </div>
                  <span className="text-xs font-mono uppercase text-zinc-500">{k.tingkatKeparahan}</span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">{k.deskripsi}</p>
                <div className="text-xs bg-zinc-50 dark:bg-zinc-950 p-2.5 rounded whitespace-pre-line text-zinc-700 dark:text-zinc-300">
                  <strong className="text-zinc-900 dark:text-zinc-100">Saran Solusi:</strong> {k.solusi}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Aturan */}
      {activeTab === 'aturan' && (
        <div className="space-y-4">
          <p className="text-xs text-zinc-500">Aturan hubungan antar fakta gejala dan kesimpulan kerusakan.</p>
          <div className="space-y-2">
            {aturanList.map((a) => (
              <div key={a.kode} className="rounded-lg border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-900 flex items-center justify-between font-mono text-xs">
                <div>
                  <strong className="text-zinc-900 dark:text-zinc-100 mr-2">[{a.kode}]</strong>
                  <span className="text-zinc-600 dark:text-zinc-400">
                    IF ({a.kondisiGejalaKode.join(' AND ')}) THEN <span className="text-blue-600 dark:text-blue-400 font-semibold">{a.kesimpulanKerusakanKode}</span>
                  </span>
                </div>
                <span className="text-xs text-zinc-500 font-sans">{a.nama}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
