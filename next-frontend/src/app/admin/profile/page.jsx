"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiLogOut, FiShield, FiMail, FiCalendar, FiHash, FiUser } from "react-icons/fi";
import Button from "@/components/ui/Button";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

function formatDate(value) {
  if (!value) return "Not available";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "A";
  return parts
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export default function AdminProfilePage() {
  const router = useRouter();

  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const clearSession = () => {
      sessionStorage.removeItem("admin_token");
      sessionStorage.removeItem("admin_user");
      window.dispatchEvent(new Event("admin-auth-changed"));
    };

    const loadProfile = async () => {
      const token = sessionStorage.getItem("admin_token");

      if (!token) {
        router.replace("/login");
        return;
      }

      // Show saved details immediately while the latest ones load.
      try {
        const saved = JSON.parse(sessionStorage.getItem("admin_user") || "null");
        if (active && saved) setAdmin(saved);
      } catch {}

      try {
        const response = await fetch(`${API_BASE_URL}/admin/me`, {
          method: "GET",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.status === 401 || response.status === 403) {
          clearSession();
          router.replace("/login");
          return;
        }

        if (!response.ok) {
          throw new Error("Could not load your profile.");
        }

        const result = await response.json();
        const me =
          result.user ||
          result.admin ||
          result.data?.user ||
          result.data?.admin ||
          result.data ||
          result;

        if (active) {
          setAdmin(me);
          sessionStorage.setItem("admin_user", JSON.stringify(me));
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Could not load your profile.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadProfile();

    return () => {
      active = false;
    };
  }, [router]);

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    const token = sessionStorage.getItem("admin_token");

    try {
      if (token) {
        await fetch(`${API_BASE_URL}/admin/logout`, {
          method: "POST",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
      }
    } catch (err) {
      console.error("Logout request failed:", err);
    } finally {
      sessionStorage.removeItem("admin_token");
      sessionStorage.removeItem("admin_user");

      window.dispatchEvent(new Event("admin-auth-changed"));

      router.replace("/login");
    }
  };

  const details = admin
    ? [
        { icon: FiUser, label: "Full name", value: admin.name },
        { icon: FiMail, label: "Email address", value: admin.email },
        { icon: FiShield, label: "Role", value: admin.role },
        { icon: FiHash, label: "Admin ID", value: admin.id },
        {
          icon: FiCalendar,
          label: "Account created",
          value: admin.created_at ? formatDate(admin.created_at) : null,
        },
      ].filter((item) => item.value !== undefined && item.value !== null)
    : [];

  return (
    <main className="container-custom py-10 sm:py-14">
      <div className="mx-auto w-full max-w-2xl">
        <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-xl shadow-black/5 dark:border-dark-border dark:bg-dark-surface">
          {/* Header */}
          <div className="flex flex-col items-center gap-4 border-b border-border/70 px-6 py-8 text-center dark:border-dark-border/70 sm:flex-row sm:text-left">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 text-2xl font-extrabold text-white shadow-lg shadow-cyan-500/20">
              {loading && !admin ? "…" : getInitials(admin?.name)}
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-2xl font-extrabold tracking-tight text-text-main dark:text-dark-text-main">
                {admin?.name || "Admin profile"}
              </h1>

              <p className="mt-1 truncate text-sm text-text-muted dark:text-dark-text-muted">
                {admin?.email || (loading ? "Loading details..." : "")}
              </p>

              {admin?.role && (
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-2.5 py-1 text-xs font-semibold capitalize text-emerald-600 dark:text-emerald-400">
                  <FiShield size={12} />
                  {admin.role}
                </span>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="px-6 py-6">
            {error && (
              <div
                role="alert"
                className="mb-5 rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-600 dark:text-red-400"
              >
                {error}
              </div>
            )}

            {loading && !admin ? (
              <div className="space-y-3" aria-busy="true">
                {[0, 1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="h-14 animate-pulse rounded-xl bg-border/40 dark:bg-dark-border/40"
                  />
                ))}
              </div>
            ) : (
              <dl className="divide-y divide-border/70 dark:divide-dark-border/70">
                {details.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
                      <Icon size={17} />
                    </span>

                    <div className="min-w-0">
                      <dt className="text-xs font-medium text-text-muted dark:text-dark-text-muted">
                        {label}
                      </dt>
                      <dd className="mt-0.5 truncate text-sm font-semibold text-text-main dark:text-dark-text-main">
                        {String(value)}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 border-t border-border/70 px-6 py-5 dark:border-dark-border/70 sm:flex-row">
            <Link href="/admin/facebook" className="flex-1">
              <Button type="button" variant="outline" className="w-full">
                Back to admin panel
              </Button>
            </Link>

            <Button
              type="button"
              variant="primary"
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex-1"
            >
              <span className="flex items-center justify-center gap-2">
                <FiLogOut size={16} />
                {loggingOut ? "Logging out..." : "Log out"}
              </span>
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}