"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    password?: string;
  }>({});

  const validate = () => {
    const nextErrors: {
      fullName?: string;
      email?: string;
      password?: string;
    } = {};
    if (!fullName.trim()) {
      nextErrors.fullName = "Vui lòng nhập họ và tên.";
    }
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
    await new Promise((resolve) => setTimeout(resolve, 1800));
    setIsSubmitting(false);
    setShowSuccess(true);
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
              Tạo tài khoản mới cho PlantUML Pro
            </p>
          </div>

          {!showSuccess && (
            <>
              <form onSubmit={handleSubmit} noValidate className="relative z-10">
                <div className="relative mb-7 group">
                  <div
                    className={cn(
                      "absolute inset-0 rounded-xl bg-white/90 dark:bg-slate-800/60 border border-gray-200 dark:border-blue-500/20 transition",
                      errors.fullName &&
                        "border-red-500 bg-red-500/10 shadow-none"
                    )}
                  />
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder=" "
                    autoComplete="name"
                    required
                    value={fullName}
                    onChange={(event) => {
                      setFullName(event.target.value);
                      if (errors.fullName) {
                        setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }
                    }}
                    className="peer relative z-10 w-full bg-transparent px-4 py-4 pr-12 text-sm text-slate-900 dark:text-slate-50 outline-none"
                  />
                  <label
                    htmlFor="fullName"
                    className={cn(
                      "absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-500 dark:text-slate-400 transition-all pointer-events-none bg-white/90 dark:bg-[rgba(15,15,20,0.8)] px-1",
                      "peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-500",
                      "peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-sm",
                      "peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-blue-500"
                    )}
                  >
                    Họ và tên
                  </label>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-blue-500/60 opacity-0 transition group-focus-within:opacity-100 animate-pulse" />
                  <div className="absolute bottom-0 left-0 h-0.5 w-0 rounded-b-xl bg-linear-to-r from-blue-500 to-purple-500 transition-all duration-500 peer-valid:w-full" />
                  {errors.fullName && (
                    <span className="mt-2 block text-xs text-red-500">
                      {errors.fullName}
                    </span>
                  )}
                </div>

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
                    autoComplete="new-password"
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
                    Tạo tài khoản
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

              <div className="text-center text-sm text-slate-500 mt-6">
                <span>Đã có tài khoản? </span>
                <Link href="/login" className="text-blue-400 hover:text-blue-300">
                  Đăng nhập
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
                Đăng ký thành công
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                Bạn có thể đăng nhập để bắt đầu sử dụng.
              </p>
              <div className="mt-4">
                <Link href="/login" className="text-blue-400 hover:text-blue-300">
                  Đi tới đăng nhập
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
