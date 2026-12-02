"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowLeft, Eye, EyeOff, Lock } from "lucide-react";
import "./AdminStudio.css";

export function AdminLoginClient() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@vraassociates.in");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
        authenticated?: boolean;
      };

      if (!response.ok || !payload.authenticated) {
        setError(payload.error || "Unable to verify credentials.");
        setSubmitting(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="vad-root vad-login-wrap">
      <div className="vad-login-card">
        <div className="vad-login-brand">
          <span>VRA Associates &bull; Editorial CMS</span>
          <h1>Insights Studio Sign In</h1>
          <p>
            Manage briefings, statutory alerts, layout templates, categories, and
            live previews for News &amp; Insights.
          </p>
        </div>

        {error ? (
          <div role="alert" className="vad-error-banner">
            {error}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 16 }}>
          <div className="vad-field">
            <label htmlFor="admin-email" className="vad-label">
              Editorial Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="username"
              className="vad-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="vad-field">
            <label htmlFor="admin-password" className="vad-label">
              Studio Passcode
            </label>
            <div className="vad-input-pass-wrap">
              <input
                id="admin-password"
                type={showPass ? "text" : "password"}
                required
                autoComplete="current-password"
                className="vad-input"
                placeholder="Enter studio passcode"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="vad-eye-btn"
                aria-label={showPass ? "Hide passcode" : "Show passcode"}
                onClick={() => setShowPass((v) => !v)}
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="vad-btn vad-btn--primary"
            style={{ width: "100%", paddingBlock: 12 }}
          >
            <Lock size={15} aria-hidden="true" />
            {submitting ? "Signing in..." : "Enter Editorial Studio"}
          </button>
        </form>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 14,
            borderTop: "1px solid var(--vad-line)",
            fontSize: 12,
            color: "var(--vad-muted)",
          }}
        >
          <Link
            href="/news"
            style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--vad-navy)", fontWeight: 600 }}
          >
            <ArrowLeft size={14} aria-hidden="true" /> Public Journal
          </Link>
          <span>Protected by HMAC session</span>
        </div>
      </div>
    </div>
  );
}
