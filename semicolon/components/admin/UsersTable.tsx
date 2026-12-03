"use client";

import { useCallback, useMemo, useState, type FormEvent } from "react";
import { Field, Modal, PageHeader, Pill, Toast, btnSm, card, td, th } from "./ui";
import { ROLE_LABEL, USERS, type AdminUser, type UserRole } from "@/lib/admin-data";
import { btn, error as errorCls, input } from "@/lib/ui";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ROLES = Object.keys(ROLE_LABEL) as UserRole[];

type ToastState = { message: string; undo?: () => void } | null;

export default function UsersTable() {
  const [users, setUsers] = useState<AdminUser[]>(USERS);
  const [q, setQ] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | UserRole>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "suspended">("all");
  const [toast, setToast] = useState<ToastState>(null);
  const closeToast = useCallback(() => setToast(null), []);

  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", role: "student" as UserRole });
  const [formErrors, setFormErrors] = useState<{ name?: string; email?: string }>({});

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return users.filter(
      (u) =>
        (roleFilter === "all" || u.role === roleFilter) &&
        (statusFilter === "all" || u.status === statusFilter) &&
        (!needle || u.name.toLowerCase().includes(needle) || u.email.toLowerCase().includes(needle)),
    );
  }, [users, q, roleFilter, statusFilter]);

  function setStatus(u: AdminUser, status: AdminUser["status"]) {
    const previous = u.status;
    setUsers((prev) => prev.map((x) => (x.id === u.id ? { ...x, status } : x)));
    setToast({
      message: status === "suspended" ? `${u.name} can no longer sign in.` : `${u.name} can sign in again.`,
      undo: () => setUsers((prev) => prev.map((x) => (x.id === u.id ? { ...x, status: previous } : x))),
    });
  }

  function changeRole(u: AdminUser, role: UserRole) {
    const previous = u.role;
    setUsers((prev) => prev.map((x) => (x.id === u.id ? { ...x, role } : x)));
    setToast({
      message: `${u.name} is now a ${ROLE_LABEL[role].toLowerCase()}.`,
      undo: () => setUsers((prev) => prev.map((x) => (x.id === u.id ? { ...x, role: previous } : x))),
    });
  }

  function addUser(e: FormEvent) {
    e.preventDefault();
    const errs: typeof formErrors = {};
    if (!form.name.trim()) errs.name = "Enter the user's full name.";
    if (!form.email.trim()) errs.email = "Enter an email address.";
    else if (!EMAIL_RE.test(form.email.trim())) errs.email = "Enter an email address like name@school.edu.";
    else if (users.some((u) => u.email.toLowerCase() === form.email.trim().toLowerCase()))
      errs.email = "An account with this email already exists.";
    setFormErrors(errs);
    if (Object.keys(errs).length) return;

    const user: AdminUser = {
      id: `u${Date.now()}`,
      name: form.name.trim(),
      email: form.email.trim(),
      role: form.role,
      status: "active",
      lastActive: "Never signed in",
    };
    setUsers((prev) => [user, ...prev]);
    setAdding(false);
    setForm({ name: "", email: "", role: "student" });
    setToast({ message: `Added ${user.name}. A setup link was emailed to them.` });
  }

  return (
    <>
      <PageHeader
        title="Users"
        description="Find any account, change a role, or stop someone from signing in."
        actions={
          <button type="button" className={btn.solid} onClick={() => setAdding(true)}>
            Add user
          </button>
        }
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_200px_170px]">
        <div>
          <label htmlFor="user-search" className="sr-only">
            Search by name or email
          </label>
          <input
            id="user-search"
            type="search"
            placeholder="Search by name or email"
            className={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="role-filter" className="sr-only">
            Filter by role
          </label>
          <select
            id="role-filter"
            className={input}
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as typeof roleFilter)}
          >
            <option value="all">All roles</option>
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {ROLE_LABEL[r]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="status-filter" className="sr-only">
            Filter by status
          </label>
          <select
            id="status-filter"
            className={input}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
          >
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>
      </div>

      <p className="mb-3 text-[0.92rem] text-ink-soft" aria-live="polite">
        Showing {filtered.length} of {users.length} users
      </p>

      <div className={`${card} overflow-x-auto`}>
        <table className="w-full min-w-[760px] border-collapse">
          <caption className="sr-only">User accounts</caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className={th}>
                Name
              </th>
              <th scope="col" className={th}>
                Role
              </th>
              <th scope="col" className={th}>
                Status
              </th>
              <th scope="col" className={th}>
                Last active
              </th>
              <th scope="col" className={`${th} text-right`}>
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id} className="border-b border-line last:border-0">
                <td className={td}>
                  <p className="font-semibold">{u.name}</p>
                  <p className="text-[0.88rem] text-ink-soft">{u.email}</p>
                </td>
                <td className={td}>
                  <label htmlFor={`role-${u.id}`} className="sr-only">
                    Role for {u.name}
                  </label>
                  <select
                    id={`role-${u.id}`}
                    value={u.role}
                    onChange={(e) => changeRole(u, e.target.value as UserRole)}
                    className="cursor-pointer rounded-lg border-2 border-line bg-white px-2.5 py-1.5 text-[0.92rem] font-medium hover:border-ink"
                  >
                    {ROLES.map((r) => (
                      <option key={r} value={r}>
                        {ROLE_LABEL[r]}
                      </option>
                    ))}
                  </select>
                </td>
                <td className={td}>
                  <Pill tone={u.status === "active" ? "green" : "red"}>
                    {u.status === "active" ? "Active" : "Suspended"}
                  </Pill>
                </td>
                <td className={`${td} text-ink-soft`}>{u.lastActive}</td>
                <td className={`${td} text-right`}>
                  {u.status === "active" ? (
                    <button
                      type="button"
                      className={`${btn.ghost} ${btnSm}`}
                      onClick={() => setStatus(u, "suspended")}
                      aria-label={`Suspend ${u.name}`}
                    >
                      Suspend
                    </button>
                  ) : (
                    <button
                      type="button"
                      className={`${btn.ghost} ${btnSm}`}
                      onClick={() => setStatus(u, "active")}
                      aria-label={`Reactivate ${u.name}`}
                    >
                      Reactivate
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-ink-soft">
                  No users match these filters. Clear the search or choose a different role.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal open={adding} onClose={() => setAdding(false)} title="Add a user">
        <form onSubmit={addUser} noValidate className="flex flex-col gap-4">
          <Field id="new-name" label="Full name">
            <input
              id="new-name"
              className={input}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              aria-invalid={formErrors.name ? true : undefined}
              aria-describedby={formErrors.name ? "new-name-error" : undefined}
            />
            {formErrors.name && (
              <p className={errorCls} id="new-name-error">
                {formErrors.name}
              </p>
            )}
          </Field>
          <Field id="new-email" label="Email address">
            <input
              id="new-email"
              type="email"
              className={input}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              aria-invalid={formErrors.email ? true : undefined}
              aria-describedby={formErrors.email ? "new-email-error" : undefined}
            />
            {formErrors.email && (
              <p className={errorCls} id="new-email-error">
                {formErrors.email}
              </p>
            )}
          </Field>
          <Field id="new-role" label="Role" hint="We email the person a link to set their own password.">
            <select
              id="new-role"
              className={input}
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })}
              aria-describedby="new-role-hint"
            >
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {ROLE_LABEL[r]}
                </option>
              ))}
            </select>
          </Field>
          <div className="mt-2 flex justify-end gap-2.5">
            <button type="button" className={btn.ghost} onClick={() => setAdding(false)}>
              Cancel
            </button>
            <button type="submit" className={btn.solid}>
              Add user
            </button>
          </div>
        </form>
      </Modal>

      {toast && <Toast message={toast.message} onUndo={toast.undo} onClose={closeToast} />}
    </>
  );
}
