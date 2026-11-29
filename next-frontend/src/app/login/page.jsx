
"use client";

import { useState } from "react";
import Image from "next/image";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Input from "@/components/ui/Field";
import Button from "@/components/ui/Button";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      // Connect your Laravel authentication API here.
      console.log({ email, password });

    } catch (error) {
      console.error("Login failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setEmail("");
    setPassword("");
    setShowPassword(false);
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-4 py-10 dark:bg-[#020617]">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />

      <div className="relative w-full max-w-md">

        {/* Login Card */}
        <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-7 shadow-2xl shadow-slate-900/5 backdrop-blur-xl sm:p-9 dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-black/30">

          {/* Branding */}
          <div className="mb-8 flex flex-col items-center">

            <div className="group flex items-center gap-3">
              <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-2 shadow-sm transition duration-300 group-hover:border-cyan-400/60 group-hover:shadow-lg group-hover:shadow-cyan-500/10">
                <Image
                  src="/LP_Logo.png"
                  alt="LankaPulse AI Logo"
                  width={48}
                  height={48}
                  priority
                  className="h-11 w-11 rounded-lg object-contain"
                />
              </div>

              <span className="brand-gradient whitespace-nowrap text-2xl font-extrabold tracking-tight">
                LankaPulse AI
              </span>
            </div>

            <div className="mt-7 text-center">
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Admin Sign In
              </h1>

              <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                Welcome back! Sign in to manage your news dashboard.
              </p>
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <Input
              label="Email Address"
              htmlFor="email"
              required
              hint="Enter your administrator email address."
            >
              <input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                autoComplete="username"
                required
                disabled={loading}
                className="w-full rounded-xl bg-transparent px-4 py-3.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 disabled:opacity-60 dark:text-white dark:placeholder:text-slate-500"
              />
            </Input>

            {/* Password */}
            <Input
              label="Password"
              htmlFor="password"
              required
            >
              <div className="flex items-center">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  disabled={loading}
                  className="w-full rounded-xl bg-transparent px-4 py-3.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 disabled:opacity-60 dark:text-white dark:placeholder:text-slate-500"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="mr-4 shrink-0 text-slate-400 transition hover:text-cyan-500"
                >
                  {showPassword ? (
                    <FaEyeSlash size={17} />
                  ) : (
                    <FaEye size={17} />
                  )}
                </button>
              </div>
            </Input>

            {/* Buttons */}
            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
                disabled={loading}
                className="flex-1"
              >
                Cancel
              </Button>

              <Button
                type="submit"
                variant="primary"
                disabled={loading}
                className="flex-1"
              >
                {loading ? "Signing In..." : "Sign In"}
              </Button>
            </div>

          </form>

          {/* Footer */}
          <div className="mt-7 border-t border-slate-200 pt-5 text-center dark:border-slate-800">
            <p className="text-xs leading-relaxed text-slate-400">
              Protected administrator access.
              <br />
              LankaPulse AI — Stay Informed. Think Smarter.
            </p>
          </div>

        </div>
      </div>
    </main>
  );
}
