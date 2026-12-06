import { seedIfEmpty } from "@/lib/seed/index.js";

export const dynamic = "force-dynamic";

export default async function AdminLogin({ searchParams }) {
  await seedIfEmpty();
  const err = searchParams?.error;
  return (
    <div style={{ maxWidth: 420, margin: "40px auto" }}>
      <div className="form-panel">
        <h1 style={{ fontSize: "1.4rem" }}>Admin Login</h1>
        <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
          SANGHA BRO'S CONCRETE INC. — site administration
        </p>
        <form method="POST" action="/api/admin/login">
          <div style={{ marginBottom: 14 }}>
            <label className="f" htmlFor="u">Username</label>
            <input id="u" name="username" type="text" required autoComplete="username" />
          </div>
          <div style={{ marginBottom: 14 }}>
            <label className="f" htmlFor="p">Password</label>
            <input id="p" name="password" type="password" required autoComplete="current-password" />
          </div>
          {err && <p className="form-error">Invalid username or password.</p>}
          <button className="btn btn-gold btn-block" type="submit">Log In</button>
        </form>
      </div>
    </div>
  );
}
