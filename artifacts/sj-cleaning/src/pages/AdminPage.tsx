import { useState, useEffect } from "react";
import {
  Phone, Mail, Trash2, Eye, EyeOff, LogOut, RefreshCw,
  CheckCircle, Clock, FileText, DollarSign, PlusCircle,
  TrendingDown, BarChart3, Tag, Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface Booking {
  id: number;
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string | null;
  isRead: boolean;
  createdAt: string;
}

interface Expense {
  id: number;
  bookingId: number | null;
  description: string;
  amount: string;
  category: string;
  date: string;
  createdAt: string;
  bookingName: string | null;
  bookingService: string | null;
}

const SERVICE_LABELS: Record<string, string> = {
  residential: "Residential Cleaning",
  commercial: "Commercial Cleaning",
  move: "Move-In / Move-Out",
  "post-construction": "Post-Construction",
  event: "Event Cleaning",
  other: "Other",
};

const CATEGORIES: Record<string, { label: string; color: string }> = {
  supplies: { label: "تەواوکەرەکان", color: "bg-blue-100 text-blue-700" },
  transport: { label: "گواستنەوە", color: "bg-purple-100 text-purple-700" },
  equipment: { label: "ئامێرەکان", color: "bg-orange-100 text-orange-700" },
  wages: { label: "مووچە", color: "bg-green-100 text-green-700" },
  other: { label: "جۆری تر", color: "bg-slate-100 text-slate-700" },
};

const TODAY = new Date().toISOString().split("T")[0];

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [authError, setAuthError] = useState("");
  const [tab, setTab] = useState<"bookings" | "accounting">("bookings");

  // Bookings state
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all");

  // Expenses state
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loadingExpenses, setLoadingExpenses] = useState(false);
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [newExpense, setNewExpense] = useState({
    bookingId: "",
    description: "",
    amount: "",
    category: "supplies",
    date: TODAY,
  });
  const [savingExpense, setSavingExpense] = useState(false);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/bookings", {
      headers: { "x-admin-password": password },
    });
    if (res.ok) {
      setAuthed(true);
      const data = await res.json();
      setBookings(data.bookings);
    } else {
      setAuthError("کەلمەی تێپەڕبوون هەڵەیە / Wrong password");
    }
  };

  const fetchBookings = async () => {
    setLoadingBookings(true);
    const res = await fetch("/api/bookings", { headers: { "x-admin-password": password } });
    const data = await res.json();
    setBookings(data.bookings);
    setLoadingBookings(false);
  };

  const fetchExpenses = async () => {
    setLoadingExpenses(true);
    const res = await fetch("/api/expenses", { headers: { "x-admin-password": password } });
    const data = await res.json();
    setExpenses(data.expenses);
    setLoadingExpenses(false);
  };

  const markRead = async (id: number) => {
    await fetch(`/api/bookings/${id}/read`, { method: "PATCH", headers: { "x-admin-password": password } });
    setBookings((prev) => prev.map((b) => b.id === id ? { ...b, isRead: true } : b));
  };

  const deleteBooking = async (id: number) => {
    if (!confirm("ئایا دڵنیایت کە ئەم داواکاریە بسڕیتەوە؟")) return;
    await fetch(`/api/bookings/${id}`, { method: "DELETE", headers: { "x-admin-password": password } });
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  const addExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingExpense(true);
    const res = await fetch("/api/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-password": password },
      body: JSON.stringify({
        ...newExpense,
        bookingId: newExpense.bookingId ? Number(newExpense.bookingId) : null,
        amount: parseFloat(newExpense.amount),
      }),
    });
    if (res.ok) {
      await fetchExpenses();
      setNewExpense({ bookingId: "", description: "", amount: "", category: "supplies", date: TODAY });
      setShowAddExpense(false);
    }
    setSavingExpense(false);
  };

  const deleteExpense = async (id: number) => {
    if (!confirm("ئایا دڵنیایت کە ئەم خەرجیە بسڕیتەوە؟")) return;
    await fetch(`/api/expenses/${id}`, { method: "DELETE", headers: { "x-admin-password": password } });
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  useEffect(() => {
    if (authed) {
      fetchBookings();
      fetchExpenses();
    }
  }, [authed]);

  // Accounting calculations
  const totalExpenses = expenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);
  const byCategory = Object.entries(CATEGORIES).map(([key, meta]) => ({
    key,
    ...meta,
    total: expenses.filter((e) => e.category === key).reduce((s, e) => s + parseFloat(e.amount), 0),
  })).filter((c) => c.total > 0);

  const thisMonthExpenses = expenses.filter((e) => {
    const d = new Date(e.date);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).reduce((s, e) => s + parseFloat(e.amount), 0);

  const filtered = bookings.filter((b) => {
    if (filter === "unread") return !b.isRead;
    if (filter === "read") return b.isRead;
    return true;
  });
  const unreadCount = bookings.filter((b) => !b.isRead).length;

  if (!authed) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Admin Panel</h1>
            <p className="text-slate-500 text-sm mt-1">S&J Elite Cleaning Services</p>
          </div>
          <form onSubmit={login} className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-1">کەلمەی تێپەڕبوون / Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                placeholder="••••••••"
              />
            </div>
            {authError && <p className="text-red-500 text-sm text-center">{authError}</p>}
            <Button type="submit" className="w-full h-12 font-bold">چوونەژوورەوە / Login</Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <FileText className="w-6 h-6 text-teal-400" />
          <div>
            <h1 className="font-bold text-lg leading-tight">Admin Panel</h1>
            <p className="text-slate-400 text-xs">S&J Elite Cleaning Services</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => { fetchBookings(); fetchExpenses(); }}
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
            title="Refresh"
          >
            <RefreshCw className={`w-4 h-4 ${(loadingBookings || loadingExpenses) ? "animate-spin" : ""}`} />
          </button>
          <button
            onClick={() => { setAuthed(false); setPassword(""); setBookings([]); setExpenses([]); }}
            className="flex items-center gap-2 text-sm px-3 py-1.5 hover:bg-slate-700 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b border-slate-200 px-6">
        <div className="max-w-6xl mx-auto flex gap-1">
          <button
            onClick={() => setTab("bookings")}
            className={`flex items-center gap-2 px-5 py-4 text-sm font-semibold border-b-2 transition-colors ${
              tab === "bookings"
                ? "border-primary text-primary"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <FileText className="w-4 h-4" />
            داواکاریەکان
            {unreadCount > 0 && (
              <span className="bg-orange-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                {unreadCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setTab("accounting")}
            className={`flex items-center gap-2 px-5 py-4 text-sm font-semibold border-b-2 transition-colors ${
              tab === "accounting"
                ? "border-primary text-primary"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <DollarSign className="w-4 h-4" />
            حسابات
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">

        {/* ── BOOKINGS TAB ── */}
        {tab === "bookings" && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <StatCard icon={<FileText className="w-6 h-6 text-blue-600" />} bg="bg-blue-100" value={bookings.length} label="کۆی داواکاریەکان" />
              <StatCard icon={<Clock className="w-6 h-6 text-orange-500" />} bg="bg-orange-100" value={unreadCount} label="نەخوێندراوەتەوە" />
              <StatCard icon={<CheckCircle className="w-6 h-6 text-green-600" />} bg="bg-green-100" value={bookings.length - unreadCount} label="خوێندراوەتەوە" />
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                <h2 className="font-bold text-slate-900 text-lg">داواکاریەکان</h2>
                <div className="flex gap-2">
                  {(["all", "unread", "read"] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                        filter === f ? "bg-primary text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {f === "all" ? "هەموو" : f === "unread" ? "نەخوێندراوەکان" : "خوێندراوەکان"}
                    </button>
                  ))}
                </div>
              </div>
              {filtered.length === 0 ? (
                <div className="text-center py-16 text-slate-400">
                  <FileText className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="font-medium">هیچ داواکاریەک نییە</p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {filtered.map((b) => (
                    <div key={b.id} className={`px-6 py-5 transition-colors ${!b.isRead ? "bg-blue-50/50" : ""}`}>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <span className="font-bold text-slate-900">{b.name}</span>
                            {!b.isRead && (
                              <span className="bg-orange-100 text-orange-600 text-xs font-semibold px-2 py-0.5 rounded-full">نوێ</span>
                            )}
                            <span className="bg-primary/10 text-primary text-xs font-semibold px-2 py-0.5 rounded-full">
                              {SERVICE_LABELS[b.service] ?? b.service}
                            </span>
                            <span className="text-xs text-slate-400">
                              {new Date(b.createdAt).toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                            <a href={`tel:${b.phone}`} className="flex items-center gap-1 hover:text-primary"><Phone className="w-3.5 h-3.5" />{b.phone}</a>
                            <a href={`mailto:${b.email}`} className="flex items-center gap-1 hover:text-primary"><Mail className="w-3.5 h-3.5" />{b.email}</a>
                          </div>
                          {b.message && (
                            <p className="mt-2 text-sm text-slate-500 bg-slate-50 rounded-lg px-3 py-2 border border-slate-100">{b.message}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          {!b.isRead && (
                            <button onClick={() => markRead(b.id)} title="Mark as read" className="p-2 hover:bg-green-100 text-slate-400 hover:text-green-600 rounded-lg transition-colors">
                              <Eye className="w-4 h-4" />
                            </button>
                          )}
                          {b.isRead && <span className="p-2 text-green-500"><EyeOff className="w-4 h-4" /></span>}
                          <button onClick={() => deleteBooking(b.id)} title="Delete" className="p-2 hover:bg-red-100 text-slate-400 hover:text-red-500 rounded-lg transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* ── ACCOUNTING TAB ── */}
        {tab === "accounting" && (
          <>
            {/* Summary cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <StatCard
                icon={<TrendingDown className="w-6 h-6 text-red-500" />}
                bg="bg-red-100"
                value={`$${totalExpenses.toFixed(2)}`}
                label="کۆی خەرجییەکان"
              />
              <StatCard
                icon={<Calendar className="w-6 h-6 text-violet-600" />}
                bg="bg-violet-100"
                value={`$${thisMonthExpenses.toFixed(2)}`}
                label="خەرجی ئەم مانگە"
              />
              <StatCard
                icon={<BarChart3 className="w-6 h-6 text-teal-600" />}
                bg="bg-teal-100"
                value={expenses.length}
                label="ژمارەی خەرجییەکان"
              />
            </div>

            {/* Category breakdown */}
            {byCategory.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 mb-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Tag className="w-4 h-4" /> خەرجی بەپێی جۆر
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {byCategory.map((c) => (
                    <div key={c.key} className="rounded-xl p-4 bg-slate-50 border border-slate-100">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${c.color}`}>{c.label}</span>
                      <p className="text-xl font-bold text-slate-900 mt-2">${c.total.toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add expense */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden mb-6">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                <h2 className="font-bold text-slate-900 text-lg">خەرجییەکان</h2>
                <button
                  onClick={() => setShowAddExpense(!showAddExpense)}
                  className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  <PlusCircle className="w-4 h-4" />
                  زیادکردنی خەرجی
                </button>
              </div>

              {showAddExpense && (
                <form onSubmit={addExpense} className="px-6 py-5 bg-slate-50 border-b border-slate-100">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-600 block mb-1">وەصف / Description *</label>
                      <input
                        required
                        value={newExpense.description}
                        onChange={(e) => setNewExpense((p) => ({ ...p, description: e.target.value }))}
                        className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white focus:border-primary outline-none text-sm"
                        placeholder="بۆ نموونە: قووتابی پاک کردنەوە"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-600 block mb-1">بڕی پارە (CAD) *</label>
                      <input
                        required
                        type="number"
                        step="0.01"
                        min="0"
                        value={newExpense.amount}
                        onChange={(e) => setNewExpense((p) => ({ ...p, amount: e.target.value }))}
                        className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white focus:border-primary outline-none text-sm"
                        placeholder="0.00"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-600 block mb-1">جۆری خەرجی</label>
                      <select
                        value={newExpense.category}
                        onChange={(e) => setNewExpense((p) => ({ ...p, category: e.target.value }))}
                        className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white focus:border-primary outline-none text-sm"
                      >
                        {Object.entries(CATEGORIES).map(([k, v]) => (
                          <option key={k} value={k}>{v.label}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-600 block mb-1">بەروار *</label>
                      <input
                        required
                        type="date"
                        value={newExpense.date}
                        onChange={(e) => setNewExpense((p) => ({ ...p, date: e.target.value }))}
                        className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white focus:border-primary outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-600 block mb-1">داواکاری پەیوەندیدار (ئارەزوو)</label>
                      <select
                        value={newExpense.bookingId}
                        onChange={(e) => setNewExpense((p) => ({ ...p, bookingId: e.target.value }))}
                        className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white focus:border-primary outline-none text-sm"
                      >
                        <option value="">— بەبێ داواکاری —</option>
                        {bookings.map((b) => (
                          <option key={b.id} value={b.id}>#{b.id} — {b.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex items-end gap-2">
                      <Button type="submit" disabled={savingExpense} className="h-10 px-6 font-bold">
                        {savingExpense ? "..." : "تۆمارکردن"}
                      </Button>
                      <button
                        type="button"
                        onClick={() => setShowAddExpense(false)}
                        className="h-10 px-4 rounded-lg bg-slate-200 text-slate-600 text-sm font-semibold hover:bg-slate-300 transition-colors"
                      >
                        داخستن
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {expenses.length === 0 ? (
                <div className="text-center py-16 text-slate-400">
                  <DollarSign className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="font-medium">هیچ خەرجییەک تۆمار نەکراوە</p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {expenses.map((exp) => (
                    <div key={exp.id} className="px-6 py-4 flex items-center justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className="font-semibold text-slate-900">{exp.description}</span>
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${CATEGORIES[exp.category]?.color ?? "bg-slate-100 text-slate-600"}`}>
                            {CATEGORIES[exp.category]?.label ?? exp.category}
                          </span>
                          {exp.bookingName && (
                            <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-semibold">
                              #{exp.bookingId} — {exp.bookingName}
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-slate-400">{exp.date}</span>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-lg font-bold text-red-500">${parseFloat(exp.amount).toFixed(2)}</span>
                        <button
                          onClick={() => deleteExpense(exp.id)}
                          className="p-1.5 hover:bg-red-100 text-slate-400 hover:text-red-500 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function StatCard({ icon, bg, value, label }: { icon: React.ReactNode; bg: string; value: React.ReactNode; label: string }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 flex items-center gap-4">
      <div className={`${bg} p-3 rounded-full`}>{icon}</div>
      <div>
        <p className="text-2xl font-bold text-slate-900">{value}</p>
        <p className="text-sm text-slate-500">{label}</p>
      </div>
    </div>
  );
}
