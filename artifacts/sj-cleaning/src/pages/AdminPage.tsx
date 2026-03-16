import { useState, useEffect } from "react";
import { Phone, Mail, Trash2, Eye, EyeOff, LogOut, RefreshCw, CheckCircle, Clock, FileText } from "lucide-react";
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

const SERVICE_LABELS: Record<string, string> = {
  residential: "Residential Cleaning",
  commercial: "Commercial Cleaning",
  move: "Move-In / Move-Out",
  "post-construction": "Post-Construction",
  event: "Event Cleaning",
  other: "Other",
};

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [authError, setAuthError] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all");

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
    setLoading(true);
    const res = await fetch("/api/bookings", {
      headers: { "x-admin-password": password },
    });
    const data = await res.json();
    setBookings(data.bookings);
    setLoading(false);
  };

  const markRead = async (id: number) => {
    await fetch(`/api/bookings/${id}/read`, {
      method: "PATCH",
      headers: { "x-admin-password": password },
    });
    setBookings((prev) => prev.map((b) => b.id === id ? { ...b, isRead: true } : b));
  };

  const deleteBooking = async (id: number) => {
    if (!confirm("ئایا دڵنیایت کە ئەم داواکاریە بسڕیتەوە؟")) return;
    await fetch(`/api/bookings/${id}`, {
      method: "DELETE",
      headers: { "x-admin-password": password },
    });
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  useEffect(() => {
    if (authed) fetchBookings();
  }, [authed]);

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
                className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                placeholder="••••••••"
              />
            </div>
            {authError && (
              <p className="text-red-500 text-sm text-center">{authError}</p>
            )}
            <Button type="submit" className="w-full h-12 font-bold">
              چوونەژوورەوە / Login
            </Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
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
            onClick={fetchBookings}
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
            title="Refresh"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
          <button
            onClick={() => { setAuthed(false); setPassword(""); setBookings([]); }}
            className="flex items-center gap-2 text-sm px-3 py-1.5 hover:bg-slate-700 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-full">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{bookings.length}</p>
              <p className="text-sm text-slate-500">کۆی داواکاریەکان</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="bg-orange-100 p-3 rounded-full">
              <Clock className="w-6 h-6 text-orange-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{unreadCount}</p>
              <p className="text-sm text-slate-500">نەخوێندراوەتەوە</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="bg-green-100 p-3 rounded-full">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{bookings.length - unreadCount}</p>
              <p className="text-sm text-slate-500">خوێندراوەتەوە</p>
            </div>
          </div>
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
                    filter === f
                      ? "bg-primary text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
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
                <div
                  key={b.id}
                  className={`px-6 py-5 transition-colors ${!b.isRead ? "bg-blue-50/50" : ""}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className="font-bold text-slate-900">{b.name}</span>
                        {!b.isRead && (
                          <span className="bg-orange-100 text-orange-600 text-xs font-semibold px-2 py-0.5 rounded-full">
                            نوێ
                          </span>
                        )}
                        <span className="bg-primary/10 text-primary text-xs font-semibold px-2 py-0.5 rounded-full">
                          {SERVICE_LABELS[b.service] ?? b.service}
                        </span>
                        <span className="text-xs text-slate-400">
                          {new Date(b.createdAt).toLocaleString("en-GB", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                        <a href={`tel:${b.phone}`} className="flex items-center gap-1 hover:text-primary">
                          <Phone className="w-3.5 h-3.5" /> {b.phone}
                        </a>
                        <a href={`mailto:${b.email}`} className="flex items-center gap-1 hover:text-primary">
                          <Mail className="w-3.5 h-3.5" /> {b.email}
                        </a>
                      </div>
                      {b.message && (
                        <p className="mt-2 text-sm text-slate-500 bg-slate-50 rounded-lg px-3 py-2 border border-slate-100">
                          {b.message}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      {!b.isRead && (
                        <button
                          onClick={() => markRead(b.id)}
                          title="Mark as read"
                          className="p-2 hover:bg-green-100 text-slate-400 hover:text-green-600 rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      )}
                      {b.isRead && (
                        <span className="p-2 text-green-500">
                          <EyeOff className="w-4 h-4" />
                        </span>
                      )}
                      <button
                        onClick={() => deleteBooking(b.id)}
                        title="Delete"
                        className="p-2 hover:bg-red-100 text-slate-400 hover:text-red-500 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
