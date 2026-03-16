import { useState, useEffect } from "react";
import {
  Phone, Mail, Trash2, Eye, EyeOff, LogOut, RefreshCw,
  CheckCircle, Clock, FileText, DollarSign, PlusCircle,
  TrendingDown, BarChart3, Tag, Calendar, ChevronDown, ChevronUp,
  Settings, Save, Image, Type,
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
  supplies:  { label: "تەواوکەرەکان", color: "bg-blue-100 text-blue-700" },
  transport: { label: "گواستنەوە",    color: "bg-purple-100 text-purple-700" },
  equipment: { label: "ئامێرەکان",    color: "bg-orange-100 text-orange-700" },
  wages:     { label: "مووچە",         color: "bg-green-100 text-green-700" },
  other:     { label: "جۆری تر",      color: "bg-slate-100 text-slate-700" },
};

const TODAY = new Date().toISOString().split("T")[0];

function emptyForm(bookingId = "") {
  return { bookingId, description: "", amount: "", category: "supplies", date: TODAY };
}

export default function AdminPage() {
  const [password, setPassword]   = useState("");
  const [authed, setAuthed]       = useState(false);
  const [authError, setAuthError] = useState("");
  const [tab, setTab]             = useState<"bookings" | "accounting" | "content">("bookings");

  // Content management state
  const [siteContent, setSiteContent]   = useState<Record<string, string>>({});
  const [contentSaving, setContentSaving] = useState<string | null>(null);
  const [contentSaved, setContentSaved]   = useState<string | null>(null);

  const [bookings, setBookings]             = useState<Booking[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [filter, setFilter]                 = useState<"all" | "unread" | "read">("all");

  const [expenses, setExpenses]               = useState<Expense[]>([]);
  const [loadingExpenses, setLoadingExpenses] = useState(false);

  // which booking row is expanded in accounting tab
  const [expanded, setExpanded] = useState<number | "general" | null>(null);
  // per-booking add-form (keyed by bookingId or "general")
  const [addForm, setAddForm]   = useState<ReturnType<typeof emptyForm> | null>(null);
  const [saving, setSaving]     = useState(false);

  /* ── auth ── */
  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/bookings", { headers: { "x-admin-password": password } });
    if (res.ok) {
      setAuthed(true);
      setBookings((await res.json()).bookings);
    } else {
      setAuthError("کەلمەی تێپەڕبوون هەڵەیە / Wrong password");
    }
  };

  /* ── data fetching ── */
  const fetchBookings = async () => {
    setLoadingBookings(true);
    const d = await (await fetch("/api/bookings", { headers: { "x-admin-password": password } })).json();
    setBookings(d.bookings);
    setLoadingBookings(false);
  };

  const fetchExpenses = async () => {
    setLoadingExpenses(true);
    const d = await (await fetch("/api/expenses", { headers: { "x-admin-password": password } })).json();
    setExpenses(d.expenses);
    setLoadingExpenses(false);
  };

  const fetchContent = async () => {
    const res = await fetch("/api/content");
    if (res.ok) setSiteContent(await res.json());
  };

  const saveContentField = async (key: string, value: string) => {
    setContentSaving(key);
    await fetch(`/api/content/${key}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "x-admin-password": password },
      body: JSON.stringify({ value }),
    });
    setSiteContent(p => ({ ...p, [key]: value }));
    setContentSaving(null);
    setContentSaved(key);
    setTimeout(() => setContentSaved(k => k === key ? null : k), 2000);
  };

  useEffect(() => { if (authed) { fetchBookings(); fetchExpenses(); fetchContent(); } }, [authed]);

  /* ── booking actions ── */
  const markRead = async (id: number) => {
    await fetch(`/api/bookings/${id}/read`, { method: "PATCH", headers: { "x-admin-password": password } });
    setBookings(p => p.map(b => b.id === id ? { ...b, isRead: true } : b));
  };

  const deleteBooking = async (id: number) => {
    if (!confirm("ئایا دڵنیایت کە ئەم داواکاریە بسڕیتەوە؟")) return;
    await fetch(`/api/bookings/${id}`, { method: "DELETE", headers: { "x-admin-password": password } });
    setBookings(p => p.filter(b => b.id !== id));
  };

  /* ── expense actions ── */
  const saveExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!addForm) return;
    setSaving(true);
    const res = await fetch("/api/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-password": password },
      body: JSON.stringify({
        ...addForm,
        bookingId: addForm.bookingId !== "" && addForm.bookingId !== "general"
          ? Number(addForm.bookingId) : null,
        amount: parseFloat(addForm.amount),
      }),
    });
    if (res.ok) { await fetchExpenses(); setAddForm(null); }
    setSaving(false);
  };

  const deleteExpense = async (id: number) => {
    if (!confirm("ئایا دڵنیایت کە ئەم خەرجیە بسڕیتەوە؟")) return;
    await fetch(`/api/expenses/${id}`, { method: "DELETE", headers: { "x-admin-password": password } });
    setExpenses(p => p.filter(ex => ex.id !== id));
  };

  /* ── helpers ── */
  const expensesFor = (bookingId: number | null) =>
    expenses.filter(ex => ex.bookingId === bookingId);

  const totalFor = (bookingId: number | null) =>
    expensesFor(bookingId).reduce((s, ex) => s + parseFloat(ex.amount), 0);

  const totalAll      = expenses.reduce((s, ex) => s + parseFloat(ex.amount), 0);
  const thisMonth     = expenses
    .filter(ex => { const d = new Date(ex.date); const n = new Date(); return d.getMonth() === n.getMonth() && d.getFullYear() === n.getFullYear(); })
    .reduce((s, ex) => s + parseFloat(ex.amount), 0);

  const byCategory = Object.entries(CATEGORIES).map(([key, meta]) => ({
    key, ...meta,
    total: expenses.filter(ex => ex.category === key).reduce((s, ex) => s + parseFloat(ex.amount), 0),
  })).filter(c => c.total > 0);

  const filtered    = bookings.filter(b =>
    filter === "unread" ? !b.isRead : filter === "read" ? b.isRead : true);
  const unreadCount = bookings.filter(b => !b.isRead).length;

  const toggleRow = (key: number | "general") => {
    if (expanded === key) { setExpanded(null); setAddForm(null); }
    else { setExpanded(key); setAddForm(null); }
  };

  const openAdd = (bookingId: number | "general", e: React.MouseEvent) => {
    e.stopPropagation();
    setExpanded(bookingId);
    setAddForm(emptyForm(bookingId === "general" ? "general" : String(bookingId)));
  };

  /* ════════════════════════════════════════════════
     LOGIN SCREEN
  ════════════════════════════════════════════════ */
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
                type="password" value={password} onChange={e => setPassword(e.target.value)}
                required autoComplete="current-password"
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

  /* ════════════════════════════════════════════════
     MAIN LAYOUT
  ════════════════════════════════════════════════ */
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
          <button onClick={() => { fetchBookings(); fetchExpenses(); }}
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors" title="Refresh">
            <RefreshCw className={`w-4 h-4 ${(loadingBookings || loadingExpenses) ? "animate-spin" : ""}`} />
          </button>
          <button onClick={() => { setAuthed(false); setPassword(""); setBookings([]); setExpenses([]); }}
            className="flex items-center gap-2 text-sm px-3 py-1.5 hover:bg-slate-700 rounded-lg transition-colors">
            <LogOut className="w-4 h-4" /><span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b border-slate-200 px-6">
        <div className="max-w-6xl mx-auto flex gap-1">
          {([
            { key: "bookings",   icon: <FileText className="w-4 h-4" />,  label: "داواکاریەکان" },
            { key: "accounting", icon: <DollarSign className="w-4 h-4" />, label: "حسابات" },
            { key: "content",    icon: <Settings className="w-4 h-4" />,   label: "بەڕێوەبردنی ناوەڕۆک" },
          ] as const).map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 px-5 py-4 text-sm font-semibold border-b-2 transition-colors ${
                tab === t.key ? "border-primary text-primary" : "border-transparent text-slate-500 hover:text-slate-800"}`}>
              {t.icon} {t.label}
              {t.key === "bookings" && unreadCount > 0 && (
                <span className="bg-orange-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">{unreadCount}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">

        {/* ══════════════════════════
            BOOKINGS TAB
        ══════════════════════════ */}
        {tab === "bookings" && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <StatCard icon={<FileText className="w-6 h-6 text-blue-600" />}   bg="bg-blue-100"   value={bookings.length}                label="کۆی داواکاریەکان" />
              <StatCard icon={<Clock className="w-6 h-6 text-orange-500" />}    bg="bg-orange-100" value={unreadCount}                    label="نەخوێندراوەتەوە" />
              <StatCard icon={<CheckCircle className="w-6 h-6 text-green-600"/>} bg="bg-green-100"  value={bookings.length - unreadCount} label="خوێندراوەتەوە" />
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                <h2 className="font-bold text-slate-900 text-lg">داواکاریەکان</h2>
                <div className="flex gap-2">
                  {(["all", "unread", "read"] as const).map(f => (
                    <button key={f} onClick={() => setFilter(f)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                        filter === f ? "bg-primary text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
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
                  {filtered.map(b => (
                    <div key={b.id} className={`px-6 py-5 transition-colors ${!b.isRead ? "bg-blue-50/50" : ""}`}>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <span className="font-bold text-slate-900">{b.name}</span>
                            {!b.isRead && <span className="bg-orange-100 text-orange-600 text-xs font-semibold px-2 py-0.5 rounded-full">نوێ</span>}
                            <span className="bg-primary/10 text-primary text-xs font-semibold px-2 py-0.5 rounded-full">{SERVICE_LABELS[b.service] ?? b.service}</span>
                            <span className="text-xs text-slate-400">
                              {new Date(b.createdAt).toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                            <a href={`tel:${b.phone}`} className="flex items-center gap-1 hover:text-primary"><Phone className="w-3.5 h-3.5" />{b.phone}</a>
                            <a href={`mailto:${b.email}`} className="flex items-center gap-1 hover:text-primary"><Mail className="w-3.5 h-3.5" />{b.email}</a>
                          </div>
                          {b.message && <p className="mt-2 text-sm text-slate-500 bg-slate-50 rounded-lg px-3 py-2 border border-slate-100">{b.message}</p>}
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          {!b.isRead && (
                            <button onClick={() => markRead(b.id)} title="Mark as read"
                              className="p-2 hover:bg-green-100 text-slate-400 hover:text-green-600 rounded-lg transition-colors">
                              <Eye className="w-4 h-4" />
                            </button>
                          )}
                          {b.isRead && <span className="p-2 text-green-500"><EyeOff className="w-4 h-4" /></span>}
                          <button onClick={() => deleteBooking(b.id)} title="Delete"
                            className="p-2 hover:bg-red-100 text-slate-400 hover:text-red-500 rounded-lg transition-colors">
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

        {/* ══════════════════════════
            ACCOUNTING TAB
        ══════════════════════════ */}
        {tab === "accounting" && (
          <>
            {/* Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <StatCard icon={<TrendingDown className="w-6 h-6 text-red-500" />}    bg="bg-red-100"    value={`$${totalAll.toFixed(2)}`}      label="کۆی خەرجییەکان" />
              <StatCard icon={<Calendar className="w-6 h-6 text-violet-600" />}     bg="bg-violet-100" value={`$${thisMonth.toFixed(2)}`}      label="خەرجی ئەم مانگە" />
              <StatCard icon={<BarChart3 className="w-6 h-6 text-teal-600" />}      bg="bg-teal-100"   value={expenses.length}                 label="ژمارەی خەرجییەکان" />
            </div>

            {/* Category breakdown */}
            {byCategory.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 mb-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2 text-sm">
                  <Tag className="w-4 h-4" /> خەرجی بەپێی جۆر
                </h3>
                <div className="flex flex-wrap gap-3">
                  {byCategory.map(c => (
                    <div key={c.key} className="flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-xl px-4 py-2">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${c.color}`}>{c.label}</span>
                      <span className="font-bold text-slate-900">${c.total.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── Per-booking expense rows ── */}
            <div className="space-y-3">

              {bookings.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 text-center py-14 text-slate-400">
                  <FileText className="w-10 h-10 mx-auto mb-2 opacity-30" />
                  <p>هیچ داواکاریەک نییە</p>
                </div>
              ) : (
                bookings.map(b => {
                  const bExpenses = expensesFor(b.id);
                  const bTotal    = totalFor(b.id);
                  const isOpen    = expanded === b.id;

                  return (
                    <div key={b.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                      {/* Booking header row — clickable */}
                      <div
                        onClick={() => toggleRow(b.id)}
                        className="flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-slate-50 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="shrink-0 w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                            #{b.id}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-bold text-slate-900">{b.name}</span>
                              <span className="bg-primary/10 text-primary text-xs font-semibold px-2 py-0.5 rounded-full">
                                {SERVICE_LABELS[b.service] ?? b.service}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 mt-0.5">
                              {new Date(b.createdAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          {bTotal > 0
                            ? <span className="text-base font-bold text-red-500">${bTotal.toFixed(2)}</span>
                            : <span className="text-xs text-slate-400">خەرجی نییە</span>
                          }
                          <button
                            onClick={e => openAdd(b.id, e)}
                            className="flex items-center gap-1 bg-primary/10 hover:bg-primary/20 text-primary px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                          >
                            <PlusCircle className="w-3.5 h-3.5" /> زیادکردن
                          </button>
                          {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                        </div>
                      </div>

                      {/* Expanded: add form + expenses list */}
                      {isOpen && (
                        <div className="border-t border-slate-100">

                          {/* Add expense form */}
                          {addForm && addForm.bookingId === String(b.id) && (
                            <form onSubmit={saveExpense} className="px-5 py-4 bg-slate-50 border-b border-slate-100">
                              <p className="text-xs font-bold text-slate-600 mb-3">زیادکردنی خەرجی بۆ: <span className="text-primary">{b.name}</span></p>
                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                                <div>
                                  <label className="text-xs text-slate-500 block mb-1">وەصف *</label>
                                  <input required value={addForm.description}
                                    onChange={e => setAddForm(p => p && ({ ...p, description: e.target.value }))}
                                    className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white focus:border-primary outline-none text-sm"
                                    placeholder="بۆ نموونە: قووتابی..." />
                                </div>
                                <div>
                                  <label className="text-xs text-slate-500 block mb-1">بڕی پارە (CAD) *</label>
                                  <input required type="number" step="0.01" min="0" value={addForm.amount}
                                    onChange={e => setAddForm(p => p && ({ ...p, amount: e.target.value }))}
                                    className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white focus:border-primary outline-none text-sm"
                                    placeholder="0.00" />
                                </div>
                                <div>
                                  <label className="text-xs text-slate-500 block mb-1">جۆر</label>
                                  <select value={addForm.category}
                                    onChange={e => setAddForm(p => p && ({ ...p, category: e.target.value }))}
                                    className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white focus:border-primary outline-none text-sm">
                                    {Object.entries(CATEGORIES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                                  </select>
                                </div>
                                <div>
                                  <label className="text-xs text-slate-500 block mb-1">بەروار *</label>
                                  <input required type="date" value={addForm.date}
                                    onChange={e => setAddForm(p => p && ({ ...p, date: e.target.value }))}
                                    className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white focus:border-primary outline-none text-sm" />
                                </div>
                              </div>
                              <div className="flex gap-2 mt-3">
                                <Button type="submit" disabled={saving} className="h-9 px-5 text-sm font-bold">
                                  {saving ? "..." : "تۆمارکردن"}
                                </Button>
                                <button type="button" onClick={() => setAddForm(null)}
                                  className="h-9 px-4 rounded-lg bg-slate-200 text-slate-600 text-sm font-semibold hover:bg-slate-300 transition-colors">
                                  داخستن
                                </button>
                              </div>
                            </form>
                          )}

                          {/* Expense list for this booking */}
                          {bExpenses.length === 0 && !(addForm?.bookingId === String(b.id)) ? (
                            <div className="px-5 py-6 text-center text-slate-400 text-sm">
                              هیچ خەرجییەک تۆمار نەکراوە بۆ ئەم داواکاریە
                            </div>
                          ) : (
                            <div className="divide-y divide-slate-100">
                              {bExpenses.map(ex => (
                                <div key={ex.id} className="px-5 py-3 flex items-center justify-between gap-3">
                                  <div className="flex items-center gap-2 min-w-0 flex-wrap">
                                    <span className="text-sm font-medium text-slate-800">{ex.description}</span>
                                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${CATEGORIES[ex.category]?.color ?? "bg-slate-100 text-slate-600"}`}>
                                      {CATEGORIES[ex.category]?.label ?? ex.category}
                                    </span>
                                    <span className="text-xs text-slate-400">{ex.date}</span>
                                  </div>
                                  <div className="flex items-center gap-2 shrink-0">
                                    <span className="font-bold text-red-500">${parseFloat(ex.amount).toFixed(2)}</span>
                                    <button onClick={() => deleteExpense(ex.id)}
                                      className="p-1.5 hover:bg-red-100 text-slate-400 hover:text-red-500 rounded-lg transition-colors">
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                              ))}
                              {bExpenses.length > 0 && (
                                <div className="px-5 py-2 bg-slate-50 flex justify-end">
                                  <span className="text-sm font-bold text-slate-700">کۆی ئەم داواکاریە: <span className="text-red-500">${bTotal.toFixed(2)}</span></span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })
              )}

              {/* ── General (unlinked) expenses ── */}
              {(() => {
                const genExpenses = expensesFor(null);
                const genTotal    = totalFor(null);
                const isOpen      = expanded === "general";
                return (
                  <div className="bg-white rounded-xl shadow-sm border border-dashed border-slate-300 overflow-hidden">
                    <div
                      onClick={() => toggleRow("general")}
                      className="flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                          <DollarSign className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-700">خەرجی گشتی</p>
                          <p className="text-xs text-slate-400">خەرجییەکانی بەبێ داواکاری تایبەت</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {genTotal > 0
                          ? <span className="text-base font-bold text-red-500">${genTotal.toFixed(2)}</span>
                          : <span className="text-xs text-slate-400">خەرجی نییە</span>
                        }
                        <button
                          onClick={e => openAdd("general", e)}
                          className="flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                        >
                          <PlusCircle className="w-3.5 h-3.5" /> زیادکردن
                        </button>
                        {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                      </div>
                    </div>

                    {isOpen && (
                      <div className="border-t border-slate-100">
                        {addForm?.bookingId === "general" && (
                          <form onSubmit={saveExpense} className="px-5 py-4 bg-slate-50 border-b border-slate-100">
                            <p className="text-xs font-bold text-slate-600 mb-3">زیادکردنی خەرجی گشتی</p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">وەصف *</label>
                                <input required value={addForm.description}
                                  onChange={e => setAddForm(p => p && ({ ...p, description: e.target.value }))}
                                  className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white focus:border-primary outline-none text-sm"
                                  placeholder="بۆ نموونە: ئامێری پاک کردنەوە" />
                              </div>
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">بڕی پارە (CAD) *</label>
                                <input required type="number" step="0.01" min="0" value={addForm.amount}
                                  onChange={e => setAddForm(p => p && ({ ...p, amount: e.target.value }))}
                                  className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white focus:border-primary outline-none text-sm"
                                  placeholder="0.00" />
                              </div>
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">جۆر</label>
                                <select value={addForm.category}
                                  onChange={e => setAddForm(p => p && ({ ...p, category: e.target.value }))}
                                  className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white focus:border-primary outline-none text-sm">
                                  {Object.entries(CATEGORIES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                                </select>
                              </div>
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">بەروار *</label>
                                <input required type="date" value={addForm.date}
                                  onChange={e => setAddForm(p => p && ({ ...p, date: e.target.value }))}
                                  className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white focus:border-primary outline-none text-sm" />
                              </div>
                            </div>
                            <div className="flex gap-2 mt-3">
                              <Button type="submit" disabled={saving} className="h-9 px-5 text-sm font-bold">
                                {saving ? "..." : "تۆمارکردن"}
                              </Button>
                              <button type="button" onClick={() => setAddForm(null)}
                                className="h-9 px-4 rounded-lg bg-slate-200 text-slate-600 text-sm font-semibold hover:bg-slate-300 transition-colors">
                                داخستن
                              </button>
                            </div>
                          </form>
                        )}

                        {genExpenses.length === 0 && !(addForm?.bookingId === "general") ? (
                          <div className="px-5 py-6 text-center text-slate-400 text-sm">
                            هیچ خەرجی گشتییەک نییە
                          </div>
                        ) : (
                          <div className="divide-y divide-slate-100">
                            {genExpenses.map(ex => (
                              <div key={ex.id} className="px-5 py-3 flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-sm font-medium text-slate-800">{ex.description}</span>
                                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${CATEGORIES[ex.category]?.color ?? "bg-slate-100 text-slate-600"}`}>
                                    {CATEGORIES[ex.category]?.label ?? ex.category}
                                  </span>
                                  <span className="text-xs text-slate-400">{ex.date}</span>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                  <span className="font-bold text-red-500">${parseFloat(ex.amount).toFixed(2)}</span>
                                  <button onClick={() => deleteExpense(ex.id)}
                                    className="p-1.5 hover:bg-red-100 text-slate-400 hover:text-red-500 rounded-lg transition-colors">
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            ))}
                            {genExpenses.length > 0 && (
                              <div className="px-5 py-2 bg-slate-50 flex justify-end">
                                <span className="text-sm font-bold text-slate-700">کۆی خەرجی گشتی: <span className="text-red-500">${genTotal.toFixed(2)}</span></span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          </>
        )}

        {/* ══════════════════════════
            CONTENT TAB
        ══════════════════════════ */}
        {tab === "content" && (
          <div className="space-y-6">
            <p className="text-sm text-slate-400 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
              دوای هەر گۆرانکاریەک کلیک لەسەر <strong>"تۆمارکردن"</strong> بکە — وێبسایتەکە خۆکار نوێ دەبێتەوە.
            </p>

            {/* ── 1. Announcement Bar ── */}
            <ContentSection title="١. باری تاریکی سەرەوە" icon={<Type className="w-4 h-4" />}>
              <ContentField label="دەقی باری سەرەوە" contentKey="announcement"
                siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="text" />
            </ContentSection>

            {/* ── 2. Hero ── */}
            <ContentSection title="٢. بەشی سەرەکی (Hero)" icon={<Type className="w-4 h-4" />}>
              <ContentField label="نووسینی بادجی (ناوچە)" contentKey="hero_badge"
                siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="text" />
              <ContentField label="سەردێڕی گەورە" contentKey="hero_title"
                siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="text" />
              <ContentField label="دەقی ژێر سەردێڕ" contentKey="hero_subtitle"
                siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="textarea" />
              <ContentField label="دەقی دکمەی BOOK NOW" contentKey="hero_btn"
                siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="text" />
            </ContentSection>

            {/* ── 3. Services ── */}
            <ContentSection title="٣. بەشی خزمەتگوزارییەکان" icon={<Type className="w-4 h-4" />}>
              <ContentField label="سەردێڕی بەش" contentKey="services_title"
                siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="text" />
              <ContentField label="دەقی ژێر سەردێڕ" contentKey="services_intro"
                siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="textarea" />
              {[1,2,3,4,5,6,7].map(i => (
                <ContentField key={i} label={`خەتی لیستی ${i}`} contentKey={`services_list_${i}`}
                  siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="text" />
              ))}
              <div className="border-t border-slate-100 pt-4 mt-2">
                <p className="text-xs font-bold text-slate-500 mb-3">— ناوی کارتەکانی خزمەتگوزاری —</p>
                {[
                  { label: "ناوی کارت ١ (Residential)", key: "services_name_residential" },
                  { label: "ناوی کارت ٢ (Commercial)",  key: "services_name_commercial" },
                  { label: "ناوی کارت ٣ (Move-In/Out)", key: "services_name_moveinout" },
                  { label: "ناوی کارت ٤ (Construction)", key: "services_name_construction" },
                  { label: "ناوی کارت ٥ (Event)",       key: "services_name_event" },
                  { label: "ناوی کارت ٦ (Pub/Rest.)",   key: "services_name_pub" },
                ].map(f => (
                  <ContentField key={f.key} label={f.label} contentKey={f.key}
                    siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="text" />
                ))}
              </div>
              <div className="border-t border-slate-100 pt-4 mt-2">
                <p className="text-xs font-bold text-slate-500 mb-1">— وێنەکانی کارتەکان (لینک https) —</p>
                <p className="text-xs text-slate-400 mb-3">ئەگەر بەتال بێت وێنەی کۆنەکە دەخرێتەوە</p>
                {[
                  { label: "وێنەی کارت ١ (Residential)", key: "services_residential_img" },
                  { label: "وێنەی کارت ٢ (Commercial)",  key: "services_commercial_img" },
                  { label: "وێنەی کارت ٣ (Move-In/Out)", key: "services_moveinout_img" },
                  { label: "وێنەی کارت ٤ (Construction)", key: "services_construction_img" },
                  { label: "وێنەی کارت ٥ (Event)",       key: "services_event_img" },
                  { label: "وێنەی کارت ٦ (Pub/Rest.)",   key: "services_pub_img" },
                ].map(f => (
                  <ContentField key={f.key} label={f.label} contentKey={f.key}
                    siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="text" placeholder="https://..." />
                ))}
              </div>
            </ContentSection>

            {/* ── 4. Why Choose Us ── */}
            <ContentSection title="٤. بەشی Why Choose Us" icon={<Type className="w-4 h-4" />}>
              <ContentField label="سەردێڕی بەش" contentKey="whychoose_title"
                siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="text" />
              {[
                { t: "ناوی بەشی ١ (Reliable)", tk: "why_reliable_title", dk: "why_reliable_desc", ik: "why_reliable_img" },
                { t: "ناوی بەشی ٢ (Staff)",    tk: "why_staff_title",    dk: "why_staff_desc",    ik: "why_staff_img" },
                { t: "ناوی بەشی ٣ (Health)",   tk: "why_health_title",   dk: "why_health_desc",   ik: "why_health_img" },
              ].map((f, i) => (
                <div key={i} className="border border-slate-100 rounded-xl p-4 space-y-3">
                  <p className="text-xs font-bold text-slate-500">{f.t}</p>
                  <ContentField label="ناو" contentKey={f.tk}
                    siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="text" />
                  <ContentField label="وەصف" contentKey={f.dk}
                    siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="textarea" />
                  <ContentField label="وێنە (لینک https)" contentKey={f.ik}
                    siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="text" placeholder="https://..." />
                </div>
              ))}
            </ContentSection>

            {/* ── 5. About / Join Us ── */}
            <ContentSection title="٥. بەشی Join Us" icon={<Type className="w-4 h-4" />}>
              <ContentField label="سەردێڕی گەورە" contentKey="aboutus_title"
                siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="text" />
              <ContentField label="دەقی دکمە" contentKey="aboutus_btn"
                siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="text" />
            </ContentSection>

            {/* ── 6. Contact ── */}
            <ContentSection title="٦. بەشی پەیوەندی (Contact)" icon={<Type className="w-4 h-4" />}>
              <ContentField label="سەردێڕی بەش" contentKey="contact_title"
                siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="text" />
              <ContentField label="دەقی ژێر سەردێڕ" contentKey="contact_subtitle"
                siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="textarea" />
              <ContentField label="ژمارەی تەلەفۆن" contentKey="contact_phone"
                siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="text" />
              <ContentField label="ئیمەیل" contentKey="contact_email"
                siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="text" />
              <ContentField label="دەقی شوێن/ناوچە" contentKey="contact_location"
                siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="text" />
            </ContentSection>

            {/* ── 7. Footer ── */}
            <ContentSection title="٧. بەشی خوارەوە (Footer)" icon={<Type className="w-4 h-4" />}>
              <ContentField label="ژمارەی تەلەفۆن" contentKey="footer_phone"
                siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="text" />
              <ContentField label="ئیمەیل" contentKey="footer_email"
                siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="text" />
              <ContentField label="دەقی ناوچە" contentKey="footer_location"
                siteContent={siteContent} onSave={saveContentField} saving={contentSaving} saved={contentSaved} type="text" />
            </ContentSection>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ icon, bg, value, label }: {
  icon: React.ReactNode; bg: string; value: React.ReactNode; label: string;
}) {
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

function ContentSection({ title, icon, children }: {
  title: string; icon: React.ReactNode; children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="flex items-center gap-2 px-5 py-4 border-b border-slate-100 bg-slate-50">
        <span className="text-primary">{icon}</span>
        <h3 className="font-bold text-slate-800 text-sm">{title}</h3>
      </div>
      <div className="px-5 py-4 space-y-4">{children}</div>
    </div>
  );
}

function ContentField({ label, contentKey, defaultVal, siteContent, onSave, saving, saved, type, placeholder }: {
  label: string;
  contentKey: string;
  defaultVal: string;
  siteContent: Record<string, string>;
  onSave: (key: string, value: string) => Promise<void>;
  saving: string | null;
  saved: string | null;
  type: "text" | "textarea";
  placeholder?: string;
}) {
  const [val, setVal] = useState(siteContent[contentKey] ?? defaultVal);

  useEffect(() => {
    setVal(siteContent[contentKey] ?? defaultVal);
  }, [siteContent[contentKey]]);

  const isSaving = saving === contentKey;
  const isSaved  = saved  === contentKey;

  return (
    <div>
      <label className="text-xs font-semibold text-slate-600 block mb-1">{label}</label>
      <div className="flex gap-2 items-start">
        {type === "textarea" ? (
          <textarea
            value={val}
            onChange={e => setVal(e.target.value)}
            rows={3}
            placeholder={placeholder ?? defaultVal}
            className="flex-1 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm resize-none"
          />
        ) : (
          <input
            value={val}
            onChange={e => setVal(e.target.value)}
            placeholder={placeholder ?? defaultVal}
            className="flex-1 h-10 px-3 rounded-lg border border-slate-200 bg-slate-50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
          />
        )}
        <button
          onClick={() => onSave(contentKey, val)}
          disabled={isSaving}
          className={`shrink-0 h-10 px-4 rounded-lg text-sm font-semibold flex items-center gap-1.5 transition-colors ${
            isSaved  ? "bg-green-500 text-white" :
            isSaving ? "bg-slate-200 text-slate-400 cursor-not-allowed" :
            "bg-primary text-white hover:bg-primary/90"
          }`}
        >
          {isSaved ? "✓ تۆمارکرا" : isSaving ? "..." : <><Save className="w-3.5 h-3.5" /> تۆمارکردن</>}
        </button>
      </div>
    </div>
  );
}
