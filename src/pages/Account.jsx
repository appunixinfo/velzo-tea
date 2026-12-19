import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Coffee,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  LogIn,
  LogOut,
  MapPin,
  Package,
  Phone,
  RefreshCw,
  ShoppingBag,
  Store,
  User,
  UserPlus,
} from "lucide-react";
import { fetchUserOrders, loginUser, registerUser } from "../services/api";

function normalizeMobile(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  return digits.length >= 10 ? digits.slice(-10) : digits;
}

function formatOrderDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatWeight(totalGrams) {
  const g = Number(totalGrams) || 0;
  if (!g) return "0 gm";
  if (g >= 1000) {
    const kg = g / 1000;
    return `${kg % 1 === 0 ? kg.toFixed(0) : kg.toFixed(2)} kg`;
  }
  return `${g} gm`;
}

export default function Account({ user, onAuthSuccess, onLogout }) {
  const location = useLocation();
  const navigate = useNavigate();
  const redirectBackTo = location.state?.from || null;

  const [tab, setTab] = useState("login"); // "login" | "register"
  const [showPassword, setShowPassword] = useState(false);

  const [loginForm, setLoginForm] = useState({ mobile: "", password: "" });
  const [regForm, setRegForm] = useState({
    name: "",
    mobile: "",
    password: "",
    businessName: "",
  });
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  const [orderTab, setOrderTab] = useState("retail"); // "retail" | "premix"
  const [retailOrders, setRetailOrders] = useState([]);
  const [premixOrders, setPremixOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState("");

  const loadOrders = async (token, autoPickTab = false) => {
    if (!token) return;
    setOrdersLoading(true);
    setOrdersError("");
    try {
      const res = await fetchUserOrders(token);
      if (res.status === "unauthorized") {
        onLogout();
        setAuthError("Your session expired. Please log in again.");
        return;
      }
      if (res.status !== "success") {
        throw new Error(res.error || "Could not load your orders.");
      }

      const retail = Array.isArray(res.retailOrders) ? res.retailOrders : [];
      const premix = Array.isArray(res.premixOrders) ? res.premixOrders : [];
      setRetailOrders(retail);
      setPremixOrders(premix);

      if (autoPickTab && retail.length === 0 && premix.length > 0) {
        setOrderTab("premix");
      }

      if (res.customer) {
        onAuthSuccess({ ...res.customer, token });
      }
    } catch (err) {
      setOrdersError(err?.message || "Unable to fetch order history.");
    } finally {
      setOrdersLoading(false);
    }
  };

  useEffect(() => {
    if (user?.token) {
      loadOrders(user.token, true);
    } else {
      setRetailOrders([]);
      setPremixOrders([]);
    }
  }, [user?.token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (authLoading) return;

    const cleanMobile = normalizeMobile(loginForm.mobile);
    if (cleanMobile.length !== 10) {
      setAuthError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!loginForm.password) {
      setAuthError("Please enter your password.");
      return;
    }

    setAuthError("");
    setAuthLoading(true);
    try {
      const res = await loginUser({
        mobile: cleanMobile,
        password: loginForm.password,
      });
      const profile = res.customer || res.user;
      if (res.status !== "success" || !res.token || !profile) {
        throw new Error(res.error || "Invalid mobile number or password.");
      }
      onAuthSuccess({ ...profile, token: res.token });
      setLoginForm({ mobile: "", password: "" });
      if (redirectBackTo) {
        navigate(redirectBackTo, { replace: true });
      }
    } catch (err) {
      setAuthError(err?.message || "Login failed. Please try again.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (authLoading) return;

    const cleanName = regForm.name.trim();
    const cleanMobile = normalizeMobile(regForm.mobile);
    if (!cleanName) {
      setAuthError("Please enter your full name.");
      return;
    }
    if (cleanMobile.length !== 10) {
      setAuthError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (regForm.password.length < 6) {
      setAuthError("Password must be at least 6 characters.");
      return;
    }

    setAuthError("");
    setAuthLoading(true);
    try {
      const res = await registerUser({
        name: cleanName,
        mobile: cleanMobile,
        password: regForm.password,
        businessName: regForm.businessName.trim(),
      });
      const profile = res.customer || res.user;
      if (res.status !== "success" || !res.token || !profile) {
        throw new Error(res.error || "Registration failed.");
      }
      onAuthSuccess({ ...profile, token: res.token });
      setRegForm({ name: "", mobile: "", password: "", businessName: "" });
      if (redirectBackTo) {
        navigate(redirectBackTo, { replace: true });
      }
    } catch (err) {
      setAuthError(err?.message || "Registration failed. Please try again.");
    } finally {
      setAuthLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#071A13] text-[#FAF7F0] pt-28 pb-24 px-5 sm:px-8">
      <div className="max-w-4xl mx-auto">
        {!user ? (
          /* LOGIN / REGISTER CARD */
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto"
          >
            <div className="text-center mb-8">
              <p className="text-xs tracking-[0.28em] uppercase text-[#D4AF37] mb-2">
                Velzo Account
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl text-[#F3D688]">
                {tab === "login" ? "Welcome Back" : "Create Account"}
              </h1>
              <p className="text-sm text-[#FAF7F0]/70 mt-2">
                {tab === "login"
                  ? "One account for your Tea Orders, Premix rates, and order history."
                  : "Register once for both retail tea shopping and premix ordering."}
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl bg-[#0B241B] border border-[#D4AF37]/30 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
              {/* Toggle Tabs */}
              <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-[#071A13] border border-[#D4AF37]/20 mb-6">
                {[
                  { id: "login", label: "Login", icon: LogIn },
                  { id: "register", label: "Register", icon: UserPlus },
                ].map((item) => {
                  const Icon = item.icon;
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setTab(item.id);
                        setAuthError("");
                        setShowPassword(false);
                      }}
                      className={`flex items-center justify-center gap-2 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                        active
                          ? "bg-[#D4AF37] text-[#071A13]"
                          : "text-[#FAF7F0]/75 hover:text-[#F3D688]"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {tab === "login" ? (
                  <motion.form
                    key="login"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 8 }}
                    onSubmit={handleLogin}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FAF7F0]/75 mb-1.5">
                        Mobile Number *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-[#D4AF37]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          required
                          type="tel"
                          autoComplete="tel"
                          placeholder="10-digit mobile number"
                          value={loginForm.mobile}
                          onChange={(e) =>
                            setLoginForm({ ...loginForm, mobile: e.target.value })
                          }
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FAF7F0]/75 mb-1.5">
                        Password *
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-[#D4AF37]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          required
                          type={showPassword ? "text" : "password"}
                          autoComplete="current-password"
                          placeholder="Enter your password"
                          value={loginForm.password}
                          onChange={(e) =>
                            setLoginForm({ ...loginForm, password: e.target.value })
                          }
                          className="w-full pl-10 pr-11 py-3 rounded-xl bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:outline-none focus:border-[#D4AF37]"
                        />
                        <button
                          type="button"
                          aria-label={showPassword ? "Hide password" : "Show password"}
                          onClick={() => setShowPassword((v) => !v)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#FAF7F0]/60 hover:text-[#F3D688] cursor-pointer"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {authError && (
                      <p className="text-xs text-red-300 bg-red-950/50 border border-red-400/30 rounded-xl px-3.5 py-2.5">
                        {authError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={authLoading}
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3D688] text-[#071A13] text-xs font-bold uppercase tracking-[0.14em] hover:opacity-95 transition cursor-pointer disabled:opacity-60"
                    >
                      {authLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <LogIn className="w-4 h-4" />
                      )}
                      {authLoading ? "Logging In..." : "Login"}
                    </button>
                  </motion.form>
                ) : (
                  <motion.form
                    key="register"
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    onSubmit={handleRegister}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FAF7F0]/75 mb-1.5">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-[#D4AF37]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          required
                          type="text"
                          autoComplete="name"
                          placeholder="e.g. Rajesh Patil"
                          value={regForm.name}
                          onChange={(e) =>
                            setRegForm({ ...regForm, name: e.target.value })
                          }
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FAF7F0]/75 mb-1.5">
                        Mobile Number *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-[#D4AF37]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          required
                          type="tel"
                          autoComplete="tel"
                          placeholder="10-digit mobile number"
                          value={regForm.mobile}
                          onChange={(e) =>
                            setRegForm({ ...regForm, mobile: e.target.value })
                          }
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FAF7F0]/75 mb-1.5">
                        Business / Shop Name (Optional)
                      </label>
                      <div className="relative">
                        <Store className="w-4 h-4 text-[#D4AF37]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          autoComplete="organization"
                          placeholder="e.g. Cafe Brown (optional)"
                          value={regForm.businessName}
                          onChange={(e) =>
                            setRegForm({
                              ...regForm,
                              businessName: e.target.value,
                            })
                          }
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FAF7F0]/75 mb-1.5">
                        Password *
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-[#D4AF37]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          required
                          minLength={6}
                          type={showPassword ? "text" : "password"}
                          autoComplete="new-password"
                          placeholder="Minimum 6 characters"
                          value={regForm.password}
                          onChange={(e) =>
                            setRegForm({ ...regForm, password: e.target.value })
                          }
                          className="w-full pl-10 pr-11 py-3 rounded-xl bg-[#071A13] border border-[#D4AF37]/25 text-sm text-[#FAF7F0] placeholder:text-[#FAF7F0]/35 focus:outline-none focus:border-[#D4AF37]"
                        />
                        <button
                          type="button"
                          aria-label={showPassword ? "Hide password" : "Show password"}
                          onClick={() => setShowPassword((v) => !v)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#FAF7F0]/60 hover:text-[#F3D688] cursor-pointer"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {authError && (
                      <p className="text-xs text-red-300 bg-red-950/50 border border-red-400/30 rounded-xl px-3.5 py-2.5">
                        {authError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={authLoading}
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3D688] text-[#071A13] text-xs font-bold uppercase tracking-[0.14em] hover:opacity-95 transition cursor-pointer disabled:opacity-60"
                    >
                      {authLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <UserPlus className="w-4 h-4" />
                      )}
                      {authLoading ? "Creating Account..." : "Register"}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : (
          /* LOGGED-IN ACCOUNT & UNIFIED ORDER HISTORY */
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-[#0B241B] border border-[#D4AF37]/30">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#071A13] border border-[#D4AF37]/35 flex items-center justify-center shrink-0">
                  {user.businessName ? (
                    <Store className="w-6 h-6 text-[#F3D688]" />
                  ) : (
                    <User className="w-6 h-6 text-[#F3D688]" />
                  )}
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-[#D4AF37]">
                    My Account
                  </p>
                  <h1 className="font-serif text-2xl text-[#F3D688] leading-tight">
                    {user.name}
                  </h1>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#FAF7F0]/70 mt-0.5">
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                      {user.mobile}
                    </span>
                    {user.businessName && (
                      <span className="inline-flex items-center gap-1.5">
                        <Store className="w-3.5 h-3.5 text-[#D4AF37]" />
                        {user.businessName}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  to="/premix-order"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/45 text-xs font-semibold text-[#F3D688] hover:bg-[#D4AF37] hover:text-[#071A13] transition"
                >
                  <Coffee className="w-3.5 h-3.5" />
                  Order Premixes
                </Link>
                <button
                  type="button"
                  onClick={() => loadOrders(user.token, false)}
                  disabled={ordersLoading}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#071A13] border border-[#D4AF37]/35 text-xs font-medium text-[#F3D688] hover:border-[#D4AF37] transition cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${ordersLoading ? "animate-spin" : ""}`}
                  />
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={onLogout}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#071A13] border border-red-400/30 text-xs font-medium text-red-300 hover:bg-red-950/40 transition cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Logout
                </button>
              </div>
            </div>

            {/* ORDER HISTORY HEADER + TABS */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="font-serif text-2xl text-[#F3D688] flex items-center gap-2.5">
                <Package className="w-5 h-5 text-[#D4AF37]" />
                Order History
              </h2>

              <div className="inline-flex p-1 rounded-full bg-[#0B241B] border border-[#D4AF37]/25 self-start">
                <button
                  type="button"
                  onClick={() => setOrderTab("retail")}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                    orderTab === "retail"
                      ? "bg-[#D4AF37] text-[#071A13]"
                      : "text-[#FAF7F0]/75 hover:text-[#F3D688]"
                  }`}
                >
                  Tea Orders ({retailOrders.length})
                </button>
                <button
                  type="button"
                  onClick={() => setOrderTab("premix")}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                    orderTab === "premix"
                      ? "bg-[#D4AF37] text-[#071A13]"
                      : "text-[#FAF7F0]/75 hover:text-[#F3D688]"
                  }`}
                >
                  Premix Orders ({premixOrders.length})
                </button>
              </div>
            </div>

            {ordersLoading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin" />
              </div>
            ) : ordersError ? (
              <div className="p-6 rounded-2xl bg-red-950/40 border border-red-400/30 text-sm text-red-200 text-center">
                {ordersError}
              </div>
            ) : orderTab === "retail" ? (
              retailOrders.length === 0 ? (
                <div className="p-12 rounded-3xl bg-[#0B241B] border border-[#D4AF37]/20 text-center">
                  <ShoppingBag className="w-12 h-12 text-[#D4AF37]/50 mx-auto mb-3" />
                  <h3 className="font-serif text-2xl text-[#F3D688]">
                    No Tea Orders Yet
                  </h3>
                  <p className="text-sm text-[#FAF7F0]/70 mt-2 max-w-md mx-auto">
                    Retail tea orders placed with{" "}
                    <span className="text-[#F3D688] font-medium">{user.mobile}</span>{" "}
                    will appear here automatically.
                  </p>
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-full bg-[#D4AF37] text-[#071A13] text-xs font-bold uppercase tracking-widest hover:bg-[#F3D688] transition"
                  >
                    Explore Tea Collections
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {retailOrders.map((order) => {
                    const isPaid = String(order.status).toUpperCase() === "PAID";
                    return (
                      <article
                        key={order.orderId}
                        className="p-5 sm:p-6 rounded-2xl bg-[#0B241B] border border-[#D4AF37]/25 space-y-4"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#D4AF37]/15">
                          <div>
                            <p className="font-mono text-sm font-bold text-[#F3D688]">
                              {order.orderId}
                            </p>
                            <p className="text-xs text-[#FAF7F0]/60 mt-0.5">
                              {formatOrderDate(order.createdAt)}
                            </p>
                          </div>

                          <div className="flex items-center gap-3">
                            <span
                              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${
                                isPaid
                                  ? "bg-[#1B8E00]/20 border-[#1B8E00]/60 text-[#B8F5A6]"
                                  : "bg-[#D4AF37]/15 border-[#D4AF37]/45 text-[#F3D688]"
                              }`}
                            >
                              {isPaid ? (
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              ) : (
                                <Clock className="w-3.5 h-3.5" />
                              )}
                              {order.status}
                            </span>
                            <span className="font-serif text-xl text-[#F3D688] tabular-nums">
                              ₹{Number(order.totalAmount).toLocaleString("en-IN")}
                            </span>
                          </div>
                        </div>

                        <div className="text-sm text-[#FAF7F0]/90">
                          <p className="text-[11px] uppercase tracking-wider text-[#FAF7F0]/50 mb-1">
                            Items
                          </p>
                          <p>{order.items}</p>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-3 pt-2 text-xs text-[#FAF7F0]/70">
                          {order.address && (
                            <p className="flex items-start gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                              <span>{order.address}</span>
                            </p>
                          )}
                          {order.paymentId && (
                            <p className="sm:text-right font-mono text-[#FAF7F0]/55">
                              Ref: {order.paymentId}
                            </p>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )
            ) : premixOrders.length === 0 ? (
              <div className="p-12 rounded-3xl bg-[#0B241B] border border-[#D4AF37]/20 text-center">
                <Coffee className="w-12 h-12 text-[#D4AF37]/50 mx-auto mb-3" />
                <h3 className="font-serif text-2xl text-[#F3D688]">
                  No Premix Orders Yet
                </h3>
                <p className="text-sm text-[#FAF7F0]/70 mt-2 max-w-md mx-auto">
                  Place your first Jaggery or Sugar premix order using your
                  custom account rates.
                </p>
                <Link
                  to="/premix-order"
                  className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-full bg-[#D4AF37] text-[#071A13] text-xs font-bold uppercase tracking-widest hover:bg-[#F3D688] transition"
                >
                  Order Premixes
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {premixOrders.map((order) => {
                  const isConfirmed =
                    String(order.status).toUpperCase() === "CONFIRMED";
                  return (
                    <article
                      key={order.orderId}
                      className="p-5 sm:p-6 rounded-2xl bg-[#0B241B] border border-[#D4AF37]/25 space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#D4AF37]/15">
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-mono text-sm font-bold text-[#F3D688]">
                              {order.orderId}
                            </p>
                            {order.businessName && (
                              <span className="px-2 py-0.5 rounded-full bg-[#071A13] border border-[#D4AF37]/25 text-[10px] text-[#FAF7F0]/75">
                                {order.businessName}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#FAF7F0]/60 mt-0.5">
                            {formatOrderDate(order.createdAt)} ·{" "}
                            {formatWeight(order.totalGrams)}
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          <span
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${
                              isConfirmed
                                ? "bg-[#1B8E00]/20 border-[#1B8E00]/60 text-[#B8F5A6]"
                                : "bg-[#D4AF37]/15 border-[#D4AF37]/45 text-[#F3D688]"
                            }`}
                          >
                            {isConfirmed ? (
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            ) : (
                              <Clock className="w-3.5 h-3.5" />
                            )}
                            {order.status}
                          </span>
                          <span className="font-serif text-xl text-[#F3D688] tabular-nums">
                            {order.totalAmount !== null &&
                            order.totalAmount !== undefined
                              ? `₹${Number(order.totalAmount).toLocaleString("en-IN")}`
                              : "Quote"}
                          </span>
                        </div>
                      </div>

                      <div className="text-sm text-[#FAF7F0]/90">
                        <p className="text-[11px] uppercase tracking-wider text-[#FAF7F0]/50 mb-1">
                          Premix Items
                        </p>
                        <p>{order.items}</p>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-3 pt-2 text-xs text-[#FAF7F0]/70">
                        {order.address && (
                          <p className="flex items-start gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                            <span>{order.address}</span>
                          </p>
                        )}
                        {order.notes && (
                          <p className="sm:text-right text-[#FAF7F0]/55">
                            Note: {order.notes}
                          </p>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
