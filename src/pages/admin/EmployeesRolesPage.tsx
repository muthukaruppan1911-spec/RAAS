import React, { useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { useNanviStore } from '../../context/NanviStoreContext';
import type { EmployeeProfile } from '../../types/nanvi';

export const EmployeesRolesPage: React.FC = () => {
  const { employees, addEmployee } = useNanviStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [dept, setDept] = useState('');
  const [role, setRole] = useState<EmployeeProfile['role']>('Content Manager');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addEmployee({
      name,
      email,
      departmentTitle: dept || 'Operations · Specialist',
      role,
      status: 'Active',
    });
    setModalOpen(false);
    setName('');
    setEmail('');
    setDept('');
  };

  return (
    <AdminLayout
      title="Employee Directory, Role Permissions & Audit Logs"
      badgeText="Private · Never Exposed Publicly"
      badgeTone="info"
      headerActions={
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="px-gutter-lg py-gutter-sm rounded bg-light-primary-container text-light-on-primary-container font-label text-label-md hover:bg-brand-secondary"
        >
          + Add Staff Member
        </button>
      }
    >
      {/* Employee Directory */}
      <section className="w-full overflow-x-auto bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md hud-glow card-lift">
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between flex-wrap gap-gutter-sm">
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              Staff &amp; HR Profiles
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Verified Plano, TX &amp; Chennai operations team with scoped portal access.
            </p>
          </div>
          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {employees.length} ACTIVE MEMBERS
          </span>
        </div>

        <table className="w-full text-left border-collapse">
          <thead className="bg-light-surface-container-low dark:bg-dark-surface-container-high border-b border-light-outline-variant dark:border-dark-outline-variant">
            <tr>
              <th className="px-gutter-lg py-gutter-sm font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Employee
              </th>
              <th className="px-gutter-lg py-gutter-sm font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                ID
              </th>
              <th className="px-gutter-lg py-gutter-sm font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Department &amp; Title
              </th>
              <th className="px-gutter-lg py-gutter-sm font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Assigned Role
              </th>
              <th className="px-gutter-lg py-gutter-sm font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
            {employees.map((emp) => (
              <tr
                key={emp.id}
                className="hover:bg-light-surface-container-low/60 dark:hover:bg-dark-surface-container-high/40"
              >
                <td className="px-gutter-lg py-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <span
                      className={`w-9 h-9 rounded-full font-label text-label-sm flex items-center justify-center shrink-0 ${
                        emp.role === 'HR Manager'
                          ? 'bg-light-primary-container text-light-on-primary-container'
                          : 'bg-info-container text-on-info-container'
                      }`}
                    >
                      {emp.initials}
                    </span>
                    <div>
                      <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                        {emp.name}
                      </p>
                      <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {emp.email}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
                  {emp.id}
                </td>
                <td className="px-gutter-lg py-gutter-md font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                  {emp.departmentTitle}
                </td>
                <td className="px-gutter-lg py-gutter-md">
                  <span
                    className={`px-gutter-sm py-0.5 rounded font-label text-label-sm ${
                      emp.role === 'Super Admin'
                        ? 'bg-light-primary-container text-light-on-primary-container'
                        : emp.role === 'HR Manager'
                          ? 'bg-info-container text-on-info-container'
                          : 'bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface'
                    }`}
                  >
                    {emp.role}
                  </span>
                </td>
                <td className="px-gutter-lg py-gutter-md">
                  <span className="px-gutter-sm py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                    {emp.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Role Permission Matrix */}
      <section className="w-full overflow-x-auto bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md card-lift">
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
          <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            Role-Based Access Control (RBAC) Matrix
          </h2>
        </div>
        <table className="w-full text-left border-collapse">
          <thead className="bg-light-surface-container-low dark:bg-dark-surface-container-high border-b border-light-outline-variant dark:border-dark-outline-variant">
            <tr>
              <th className="px-gutter-lg py-gutter-sm font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Module Permission
              </th>
              <th className="px-gutter-lg py-gutter-sm font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Super Admin
              </th>
              <th className="px-gutter-lg py-gutter-sm font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                HR Manager
              </th>
              <th className="px-gutter-lg py-gutter-sm font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Content Manager
              </th>
              <th className="px-gutter-lg py-gutter-sm font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Editor
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
            <tr>
              <td className="px-gutter-lg py-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                Publish / Unpublish Videos
              </td>
              <td className="px-gutter-lg py-gutter-sm font-mono text-mono-sm text-success dark:text-success-container">
                Full
              </td>
              <td className="px-gutter-lg py-gutter-sm font-mono text-mono-sm text-success dark:text-success-container">
                Full
              </td>
              <td className="px-gutter-lg py-gutter-sm font-mono text-mono-sm text-success dark:text-success-container">
                Full
              </td>
              <td className="px-gutter-lg py-gutter-sm font-mono text-mono-sm text-warning dark:text-warning-container">
                Draft Only
              </td>
            </tr>
            <tr>
              <td className="px-gutter-lg py-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                Manage Employees &amp; Roles
              </td>
              <td className="px-gutter-lg py-gutter-sm font-mono text-mono-sm text-success dark:text-success-container">
                Full
              </td>
              <td className="px-gutter-lg py-gutter-sm font-mono text-mono-sm text-success dark:text-success-container">
                Full
              </td>
              <td className="px-gutter-lg py-gutter-sm font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                None
              </td>
              <td className="px-gutter-lg py-gutter-sm font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                None
              </td>
            </tr>
            <tr>
              <td className="px-gutter-lg py-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                Website Settings &amp; Navigation
              </td>
              <td className="px-gutter-lg py-gutter-sm font-mono text-mono-sm text-success dark:text-success-container">
                Full
              </td>
              <td className="px-gutter-lg py-gutter-sm font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Read Only
              </td>
              <td className="px-gutter-lg py-gutter-sm font-mono text-mono-sm text-success dark:text-success-container">
                Menus Only
              </td>
              <td className="px-gutter-lg py-gutter-sm font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                None
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-dark-surface/75 flex items-center justify-center p-gutter-lg"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md max-w-md w-full p-gutter-xl flex flex-col gap-gutter-md"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              Add Staff Member
            </h2>
            <form onSubmit={handleAdd} className="flex flex-col gap-gutter-md">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name *"
                className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work Email *"
                className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high"
              />
              <input
                type="text"
                value={dept}
                onChange={(e) => setDept(e.target.value)}
                placeholder="Department & Title"
                className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high"
              />
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as EmployeeProfile['role'])}
                className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high"
              >
                <option value="HR Manager">HR Manager</option>
                <option value="Super Admin">Super Admin</option>
                <option value="Content Manager">Content Manager</option>
                <option value="Editor">Editor</option>
              </select>
              <div className="flex justify-end gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-gutter-lg py-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-gutter-lg py-gutter-sm rounded bg-light-primary-container text-light-on-primary-container font-label text-label-md"
                >
                  Create Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
