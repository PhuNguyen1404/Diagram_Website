"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );
  const [socialLoading, setSocialLoading] = useState<string | null>(null);

  const validate = () => {
    const nextErrors: { email?: string; password?: string } = {};
    if (!email.trim()) {
      nextErrors.email = "Vui lòng nhập email.";
    } else if (!EMAIL_REGEX.test(email)) {
      nextErrors.email = "Email không đúng định dạng.";
    }
    if (!password.trim()) {
      nextErrors.password = "Vui lòng nhập mật khẩu.";
    } else if (password.length < 6) {
      nextErrors.password = "Mật khẩu cần ít nhất 6 ký tự.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSocialLoading(null);
    await new Promise((resolve) => setTimeout(resolve, 1800));
    setIsSubmitting(false);
    setShowSuccess(true);
  };

  const handleSocial = async (provider: string) => {
    if (isSubmitting) return;
    setSocialLoading(provider);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setSocialLoading(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0f] flex items-center justify-center px-4 py-10 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute h-0.5 w-0.5 rounded-full bg-blue-500/80 animate-pulse top-[20%] left-[15%]" />
        <div className="absolute h-0.5 w-0.5 rounded-full bg-blue-500/80 animate-pulse [animation-delay:1s] top-[60%] left-[80%]" />
        <div className="absolute h-0.5 w-0.5 rounded-full bg-blue-500/80 animate-pulse [animation-delay:2s] top-[80%] left-[20%]" />
        <div className="absolute h-0.5 w-0.5 rounded-full bg-blue-500/80 animate-pulse [animation-delay:3s] top-[30%] left-[70%]" />
        <div className="absolute h-0.5 w-0.5 rounded-full bg-blue-500/80 animate-pulse [animation-delay:4s] top-[10%] left-[60%]" />
      </div>

      <div className="w-full max-w-[420px] relative z-10">
        <div className="relative overflow-hidden rounded-2xl border border-gray-200 dark:border-blue-500/20 bg-white/95 dark:bg-[rgba(15,15,20,0.95)] p-8 sm:p-10 backdrop-blur-xl">
          <div className="pointer-events-none absolute -top-1/2 -left-1/2 h-[200%] w-[200%] bg-[radial-gradient(circle,rgba(59,130,246,0.1)_0%,transparent_70%)] animate-pulse animation-duration-[6s]" />

          <div className="text-center mb-9">
            <div className="relative mx-auto mb-6 h-20 w-20 flex items-center justify-center">
              <div className="relative z-10 text-blue-500 animate-spin animation-duration-[8s]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle
                    cx="12"
                    cy="12"
                    r="3"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
              <div className="absolute inset-0">
                <div className="absolute inset-2 rounded-full border border-blue-500/30 animate-ping animation-duration-[3s]" />
                <div className="absolute inset-1 rounded-full border border-blue-500/30 animate-ping animation-duration-[3s] [animation-delay:1s]" />
                <div className="absolute inset-0 rounded-full border border-blue-500/30 animate-ping animation-duration-[3s] [animation-delay:2s]" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              Neural Access
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              Kết nối vào workspace PlantUML Pro
            </p>
          </div>

          {!showSuccess && (
            <>
              <form onSubmit={handleSubmit} noValidate className="relative z-10">
                <div className="relative mb-7 group">
                  <div
                    className={cn(
                      "absolute inset-0 rounded-xl bg-white/90 dark:bg-slate-800/60 border border-gray-200 dark:border-blue-500/20 transition",
                      errors.email &&
                        "border-red-500 bg-red-500/10 shadow-none"
                    )}
                  />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder=" "
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    className="peer relative z-10 w-full bg-transparent px-4 py-4 pr-12 text-sm text-slate-900 dark:text-slate-50 outline-none"
                  />
                  <label
                    htmlFor="email"
                    className={cn(
                      "absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-500 dark:text-slate-400 transition-all pointer-events-none bg-white/90 dark:bg-[rgba(15,15,20,0.8)] px-1",
                      "peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-500",
                      "peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm",
                      "peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-blue-500"
                    )}
                  >
                    Email
                  </label>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-blue-500/60 opacity-0 transition group-focus-within:opacity-100 animate-pulse" />
                  <div className="absolute bottom-0 left-0 h-0.5 w-0 rounded-b-xl bg-linear-to-r from-blue-500 to-purple-500 transition-all duration-500 peer-valid:w-full" />
                  {errors.email && (
                    <span className="mt-2 block text-xs text-red-500">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="relative mb-7 group">
                  <div
                    className={cn(
                      "absolute inset-0 rounded-xl bg-white/90 dark:bg-slate-800/60 border border-gray-200 dark:border-blue-500/20 transition",
                      errors.password &&
                        "border-red-500 bg-red-500/10 shadow-none"
                    )}
                  />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder=" "
                    autoComplete="current-password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      if (errors.password) {
                        setErrors((prev) => ({ ...prev, password: undefined }));
                      }
                    }}
                    className="peer relative z-10 w-full bg-transparent px-4 py-4 pr-24 text-sm text-slate-900 dark:text-slate-50 outline-none"
                  />
                  <label
                    htmlFor="password"
                    className={cn(
                      "absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-500 dark:text-slate-400 transition-all pointer-events-none bg-white/90 dark:bg-[rgba(15,15,20,0.8)] px-1",
                      "peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-500",
                      "peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm",
                      "peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-blue-500"
                    )}
                  >
                    Mật khẩu
                  </label>
                  <button
                    type="button"
                    className={cn(
                      "absolute right-12 top-1/2 -translate-y-1/2 z-20 rounded-md p-1 text-slate-400 transition hover:text-blue-400 hover:bg-blue-500/10",
                      showPassword && "text-blue-400"
                    )}
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path
                          d="M3.53 2.47a.75.75 0 00-1.06 1.06l11 11a.75.75 0 101.06-1.06l-2.82-2.82c.8-.67 1.5-1.49 2.04-2.42a.75.75 0 000-.56C12.58 4.84 10.89 3.75 9 3.75c-.69 0-1.36.1-2 .29L3.53 2.47zM7.974 5.847L10.126 8a1.5 1.5 0 01-2.126-2.126l-.026-.027z"
                          fill="currentColor"
                        />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path
                          d="M9 3.75c-3.15 0-5.85 1.89-7.02 4.72a.75.75 0 000 .56c1.17 2.83 3.87 4.72 7.02 4.72s5.85-1.89 7.02-4.72a.75.75 0 000-.56C14.85 5.64 12.15 3.75 9 3.75zM9 12a3 3 0 110-6 3 3 0 010 6z"
                          fill="currentColor"
                        />
                      </svg>
                    )}
                  </button>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-blue-500/60 opacity-0 transition group-focus-within:opacity-100 animate-pulse" />
                  <div className="absolute bottom-0 left-0 h-0.5 w-0 rounded-b-xl bg-linear-to-r from-blue-500 to-purple-500 transition-all duration-500 peer-valid:w-full" />
                  {errors.password && (
                    <span className="mt-2 block text-xs text-red-500">
                      {errors.password}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-slate-600 dark:text-slate-300 mb-8">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(event) => setRemember(event.target.checked)}
                      className="peer sr-only"
                    />
                    <span className="relative flex h-5 w-5 items-center justify-center rounded border border-gray-300 dark:border-blue-500/40 bg-white/90 dark:bg-slate-800/60 transition peer-checked:bg-blue-500 peer-checked:border-blue-500 peer-checked:shadow-[0_0_8px_rgba(59,130,246,0.4)]">
                      <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                        <path
                          d="M1 5l3 3 7-7"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-white opacity-0 peer-checked:opacity-100"
                        />
                      </svg>
                    </span>
                    <span>Lưu phiên đăng nhập</span>
                  </label>
                  <Link
                    href="/register"
                    className="text-blue-400 hover:text-blue-300"
                  >
                    Tạo tài khoản mới
                  </Link>
                </div>

                <button
                  type="submit"
                  className={cn(
                    "relative w-full overflow-hidden rounded-xl py-3 text-sm font-semibold text-white transition",
                    "hover:scale-[1.01] active:scale-[0.99]",
                    isSubmitting && "opacity-70"
                  )}
                  disabled={isSubmitting}
                >
                  <span className="absolute inset-0 bg-linear-to-br from-blue-500 to-purple-500" />
                  <span className={cn("relative z-10", isSubmitting && "opacity-0")}>
                    Khởi tạo kết nối
                  </span>
                  {isSubmitting && (
                    <span className="absolute inset-0 z-10 flex items-center justify-center gap-1">
                      <span className="h-4 w-1.5 rounded bg-white/90 animate-pulse" />
                      <span className="h-4 w-1.5 rounded bg-white/90 animate-pulse [animation-delay:0.1s]" />
                      <span className="h-4 w-1.5 rounded bg-white/90 animate-pulse [animation-delay:0.2s]" />
                    </span>
                  )}
                </button>
              </form>

              <div className="flex items-center gap-4 my-7">
                <div className="flex-1 h-px bg-linear-to-r from-transparent via-blue-500/40 to-transparent" />
                <span className="text-xs uppercase tracking-[0.5px] text-slate-500 dark:text-slate-500">
                  hoặc đăng nhập bằng
                </span>
                <div className="flex-1 h-px bg-linear-to-r from-transparent via-blue-500/40 to-transparent" />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mb-7">
                {["Google AI", "GitHub Copilot"].map((provider) => (
                  <button
                    key={provider}
                    type="button"
                    className="relative flex-1 overflow-hidden rounded-lg px-4 py-3 text-xs font-semibold text-slate-700 dark:text-slate-200 transition hover:text-slate-900 dark:hover:text-white"
                    onClick={() => handleSocial(provider)}
                    disabled={!!socialLoading}
                  >
                    <span className="absolute inset-0 bg-white/90 dark:bg-slate-800/60 border border-gray-200 dark:border-blue-500/20" />
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {socialLoading === provider ? (
                        <>
                          <span className="h-3 w-1 rounded bg-slate-200 animate-pulse" />
                          <span className="h-3 w-1 rounded bg-slate-200 animate-pulse [animation-delay:0.1s]" />
                          <span className="h-3 w-1 rounded bg-slate-200 animate-pulse [animation-delay:0.2s]" />
                        </>
                      ) : provider === "Google AI" ? (
                        <svg width="16" height="16" viewBox="0 0 16 16">
                          <path
                            fill="#4285F4"
                            d="M14.9 8.161c0-.476-.039-.954-.118-1.421H8.021v2.681h3.833a3.321 3.321 0 01-1.431 2.161v1.785h2.3c1.349-1.25 2.177-3.103 2.177-5.206z"
                          />
                          <path
                            fill="#34A853"
                            d="M8.021 15c1.951 0 3.57-.65 4.761-1.754l-2.3-1.785c-.653.447-1.477.707-2.461.707-1.887 0-3.487-1.274-4.057-2.991H1.617V11.1C2.8 13.481 5.282 15 8.021 15z"
                          />
                          <path
                            fill="#FBBC05"
                            d="M3.964 9.177a4.97 4.97 0 010-2.354V4.9H1.617a8.284 8.284 0 000 7.623l2.347-1.346z"
                          />
                          <path
                            fill="#EA4335"
                            d="M8.021 3.177c1.064 0 2.02.375 2.75 1.111l2.041-2.041C11.616 1.016 9.97.446 8.021.446c-2.739 0-5.221 1.519-6.404 3.9l2.347 1.346c.57-1.717 2.17-2.515 4.057-2.515z"
                          />
                        </svg>
                      ) : (
                        <svg width="16" height="16" viewBox="0 0 16 16">
                          <path
                            fill="#000000"
                            d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
                          />
                        </svg>
                      )}
                      <span>{provider}</span>
                    </span>
                  </button>
                ))}
              </div>

              <div className="text-center text-sm text-slate-500">
                <span>Chưa có tài khoản? </span>
                <Link href="/register" className="text-blue-400 hover:text-blue-300">
                  Đăng ký ngay
                </Link>
              </div>
            </>
          )}

          {showSuccess && (
            <div className="text-center py-10 transition-all">
              <div className="relative mx-auto mb-5 h-20 w-20 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-2 border-emerald-400/70 animate-ping" />
                <div className="absolute inset-2 rounded-full border-2 border-emerald-400/70 animate-ping [animation-delay:0.2s]" />
                <div className="absolute inset-4 rounded-full border-2 border-emerald-400/70 animate-ping [animation-delay:0.4s]" />
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M9 12l2 2 4-4"
                    stroke="#10b981"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50">
                Kết nối thành công
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                Đang chuyển bạn vào workspace...
              </p>
              <div className="mt-4">
                <Link href="/workspaces" className="text-blue-400 hover:text-blue-300">
                  Đi tới Workspaces
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
