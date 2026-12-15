
import React, { useEffect, useMemo, useState } from "react";

import {
  Users,
  Search,
  Download,
  CheckCircle2,
  Pause,
  User,
  Eye,
  Pencil,
  Trash2,
  Save,
  Crown,
  Star,
  MinusCircle,
  X,
  RefreshCw,
} from "lucide-react";

import { ResponsiveContainer, AreaChart, Area } from "recharts";
import { getAllUsers, updateUser, deleteUser } from "../../api";


// AVATAR COLORS
const avatarColors = [
  "bg-blue-600 text-white",
  "bg-orange-500 text-white",
  "bg-emerald-500 text-white",
  "bg-purple-600 text-white",
  "bg-indigo-600 text-white",
  "bg-teal-600 text-white",
];

// INITIALS
function getInitials(name = "") {
  const parts = name.trim().split(/\s+/);

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

// DATE FORMAT
function formatDate(date) {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "N/A";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// RELATIVE DATE
function getRelativeDate(date) {
  if (!date) return "";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "";

  const diff = Math.max(
    0,
    Date.now() - parsedDate.getTime()
  );

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";

  return `${days} days ago`;
}

// USERS PAGE
function UsersPage({ topBar }) {
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [searchQuery, setSearchQuery] = useState("");

  const [roleFilter, setRoleFilter] = useState("All Roles");

  const [statusFilter, setStatusFilter] = useState("All Status");

  const [viewingUser, setViewingUser] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    role: "User",
    status: "Active",
  });
  const [savingUser, setSavingUser] = useState(false);
  const [deletingUserId, setDeletingUserId] = useState(null);

  // =====================================
  // GET ALL USERS API
  // =====================================

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllUsers();

      if (!data.success) {
        throw new Error(data.message || "Unable to fetch users");
      }

      const formattedUsers = (data.users || []).map(
        (user, index) => {
          const name = user.username || "Unknown User";

          return {
            id: user._id,

            initials: getInitials(name),

            name: name,

            email: user.email || "N/A",

            role:
              user.role === "admin"
                ? "Admin"
                : "User",

            status: user.status || "Active",

            joinedDate: formatDate(user.createdAt),

            relativeJoined: getRelativeDate(user.createdAt),

            createdAt: user.createdAt,

            avatarBg:
              avatarColors[index % avatarColors.length],
          };
        }
      );

      setUsers(formattedUsers);

    } catch (error) {
      console.error("Fetch Users Error:", error);

      setError(
        error.message || "Failed to fetch users"
      );

    } finally {
      setLoading(false);
    }
  };

  // EDIT USER
  const openEditModal = (user) => {
    setEditingUser(user);
    setEditForm({
      name: user.name || "",
      email: user.email || "",
      role: user.role || "User",
      status: user.status || "Active",
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();

    if (!editingUser) return;

    try {
      setSavingUser(true);

      await updateUser(editingUser.id, {
        username: editForm.name.trim(),
        email: editForm.email.trim(),
        role: editForm.role.toLowerCase(),
        status: editForm.status,
      });

      setEditingUser(null);
      await fetchUsers();
      alert("User updated successfully.");
    } catch (error) {
      console.error("Update User Error:", error);
      alert(error.message || "Failed to update user.");
    } finally {
      setSavingUser(false);
    }
  };

  // DELETE USER
  const handleDeleteUser = async (user) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${user.name}? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeletingUserId(user.id);
      await deleteUser(user.id);

      if (viewingUser?.id === user.id) {
        setViewingUser(null);
      }

      await fetchUsers();
      alert("User deleted successfully.");
    } catch (error) {
      console.error("Delete User Error:", error);
      alert(error.message || "Failed to delete user.");
    } finally {
      setDeletingUserId(null);
    }
  };

  // FETCH USERS ON PAGE LOAD
  useEffect(() => {
    fetchUsers();
  }, []);

  // =====================================
  // DYNAMIC SUMMARY
  // =====================================

  const totalUsers = users.length;

  const activeUsers = users.filter(
    (user) => user.status === "Active"
  ).length;

  const inactiveUsers = users.filter(
    (user) => user.status === "Inactive"
  ).length;

  const adminUsers = users.filter(
    (user) => user.role === "Admin"
  ).length;

  const summaryCards = [
    {
      id: "total-users",
      value: totalUsers,
      label: "Total Users",
      growth: "Registered Accounts",
      icon: Users,
      iconWrap: "bg-amber-100 text-orange-500",
      stroke: "#f97316",
      fill: "#ffedd5",
      series: [20, 35, 30, 50, 45, 65, totalUsers],
    },

    {
      id: "active-users",
      value: activeUsers,
      label: "Active Users",
      growth: "Active Accounts",
      icon: CheckCircle2,
      iconWrap: "bg-emerald-100 text-emerald-600",
      stroke: "#10b981",
      fill: "#d1fae5",
      series: [15, 30, 40, 35, 55, 60, activeUsers],
    },

    {
      id: "inactive-users",
      value: inactiveUsers,
      label: "Inactive Users",
      growth: "Inactive Accounts",
      icon: Pause,
      iconWrap: "bg-purple-100 text-purple-600",
      stroke: "#9333ea",
      fill: "#f3e8ff",
      series: [10, 20, 15, 30, 25, 35, inactiveUsers],
    },

    {
      id: "admin-users",
      value: adminUsers,
      label: "Admin Users",
      growth: "Administrator Accounts",
      icon: Crown,
      iconWrap: "bg-sky-100 text-sky-600",
      stroke: "#0ea5e9",
      fill: "#e0f2fe",
      series: [5, 10, 8, 15, 12, 18, adminUsers],
    },
  ];

  // =====================================
  // SEARCH AND FILTER
  // =====================================

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesRole =
        roleFilter === "All Roles" ||
        user.role === roleFilter;

      const matchesStatus =
        statusFilter === "All Status" ||
        user.status === statusFilter;

      const query = searchQuery.trim().toLowerCase();

      const matchesSearch =
        !query ||
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.role.toLowerCase().includes(query);

      return (
        matchesRole &&
        matchesStatus &&
        matchesSearch
      );
    });
  }, [users, searchQuery, roleFilter, statusFilter]);

  // =====================================
  // EXPORT CSV
  // =====================================

  const handleExportCsv = () => {
    if (filteredUsers.length === 0) {
      alert("No users available to export.");
      return;
    }

    const headers = [
      "ID",
      "Name",
      "Email",
      "Role",
      "Status",
      "Joined On",
    ];

    const rows = filteredUsers.map((user, index) => [
      index + 1,
      `"${user.name.replace(/"/g, '""')}"`,
      `"${user.email.replace(/"/g, '""')}"`,
      user.role,
      user.status,
      user.joinedDate,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob(
      ["\uFEFF" + csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.setAttribute(
      "download",
      "users-export.csv"
    );

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  // =====================================
  // ROLE BADGE
  // =====================================

  const renderRoleBadge = (role) => {
    if (role === "Admin") {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200/80">
          <Crown className="w-3.5 h-3.5" />
          <span>Admin</span>
        </span>
      );
    }

    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-600 border border-sky-200/80">
        <User className="w-3.5 h-3.5" />
        <span>User</span>
      </span>
    );
  };

  // =====================================
  // STATUS BADGE
  // =====================================

  const renderStatusBadge = (status) => {
    if (status === "Inactive") {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-500">
          <MinusCircle className="w-3.5 h-3.5" />
          Inactive
        </span>
      );
    }

    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
        <span className="w-2 h-2 rounded-full bg-emerald-500" />
        Active
      </span>
    );
  };

  // =====================================
  // VIEW
  // =====================================

  return (
    <div className="flex-1 bg-[#f8fafc] min-h-screen p-4 sm:p-6 space-y-5 overflow-x-hidden">

      {topBar}

      {/* HERO BANNER */}

      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-50 via-orange-50/90 to-amber-100 border border-orange-100 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">

        <div className="flex items-center gap-4 z-10">

          <div className="w-12 h-12 rounded-2xl bg-white/85 border border-orange-200/60 text-slate-900 flex items-center justify-center shadow-sm shrink-0">
            <Users className="w-6 h-6" />
          </div>

          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              Users
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Manage registered users on your website
            </p>
          </div>

        </div>

        <button
          type="button"
          onClick={fetchUsers}
          disabled={loading}
          className="z-10 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-xs sm:text-sm font-semibold shadow-sm transition disabled:opacity-60"
        >
          <RefreshCw
            className={`w-4 h-4 ${
              loading ? "animate-spin" : ""
            }`}
          />

          Refresh Users
        </button>

      </section>

      {/* SUMMARY CARDS */}

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

        {summaryCards.map((card) => {
          const Icon = card.icon;

          const spark = card.series.map(
            (val, idx) => ({
              idx,
              val,
            })
          );

          return (
            <div
              key={card.id}
              className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm flex items-center justify-between gap-3"
            >

              <div className="flex items-center gap-3">

                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${card.iconWrap}`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <div>

                  <p className="text-xl font-bold text-slate-900 leading-tight">
                    {loading ? "..." : card.value}
                  </p>

                  <p className="text-xs text-slate-500">
                    {card.label}
                  </p>

                  <p className="text-[11px] font-semibold mt-0.5 text-slate-400">
                    {card.growth}
                  </p>

                </div>

              </div>

              <div className="w-24 h-12 shrink-0">

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >
                  <AreaChart data={spark}>

                    <Area
                      type="monotone"
                      dataKey="val"
                      stroke={card.stroke}
                      strokeWidth={2}
                      fill={card.fill}
                      isAnimationActive={false}
                    />

                  </AreaChart>
                </ResponsiveContainer>

              </div>

            </div>
          );
        })}

      </section>

      {/* USERS TABLE SECTION */}

      <section className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-5 shadow-sm space-y-5">

        {/* SEARCH AND FILTER */}

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">

          <div className="relative flex-1 max-w-md">

            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />

            <input
              type="text"
              value={searchQuery}
              onChange={(e) =>
                setSearchQuery(e.target.value)
              }
              placeholder="Search by name, email or role..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-400/30 focus:border-orange-400"
            />

          </div>

          <div className="flex flex-wrap items-center gap-2.5">

            {/* ROLE FILTER */}

            <select
              value={roleFilter}
              onChange={(e) =>
                setRoleFilter(e.target.value)
              }
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-400/30 cursor-pointer"
            >
              <option value="All Roles">
                All Roles
              </option>

              <option value="User">
                User
              </option>

              <option value="Admin">
                Admin
              </option>

            </select>

            {/* STATUS FILTER */}

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value)
              }
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-400/30 cursor-pointer"
            >
              <option value="All Status">
                All Status
              </option>

              <option value="Active">
                Active
              </option>

              <option value="Inactive">
                Inactive
              </option>

            </select>

            {/* EXPORT */}

            <button
              type="button"
              onClick={handleExportCsv}
              disabled={loading || filteredUsers.length === 0}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-xs sm:text-sm font-semibold shadow-sm transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>

          </div>

        </div>

        {/* TABLE */}

        <div className="overflow-x-auto">

          <table className="w-full text-left border-collapse min-w-[780px]">

            <thead>

              <tr className="text-[11px] font-semibold text-slate-400 border-b border-slate-100">

                <th className="py-3 px-2 w-12">
                  #
                </th>

                <th className="py-3 px-2 w-16">
                  Avatar
                </th>

                <th className="py-3 px-3">
                  Name
                </th>

                <th className="py-3 px-3">
                  Email
                </th>

                <th className="py-3 px-3">
                  Role
                </th>

                <th className="py-3 px-3">
                  Status
                </th>

                <th className="py-3 px-3">
                  Joined On
                </th>

                <th className="py-3 px-2 text-right">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody className="divide-y divide-slate-100 text-xs">

              {/* LOADING */}

              {loading ? (

                <tr>
                  <td
                    colSpan={8}
                    className="py-12 text-center text-orange-500 font-medium"
                  >
                    <div className="flex flex-col items-center gap-3">

                      <RefreshCw className="w-6 h-6 animate-spin" />

                      Loading users...

                    </div>
                  </td>
                </tr>

              ) : error ? (

                /* ERROR */

                <tr>
                  <td
                    colSpan={8}
                    className="py-12 text-center"
                  >

                    <p className="text-red-500 font-medium mb-3">
                      {error}
                    </p>

                    <button
                      type="button"
                      onClick={fetchUsers}
                      className="px-4 py-2 rounded-lg bg-orange-500 text-white hover:bg-orange-600"
                    >
                      Try Again
                    </button>

                  </td>
                </tr>

              ) : filteredUsers.length === 0 ? (

                /* EMPTY */

                <tr>
                  <td
                    colSpan={8}
                    className="py-12 text-center text-slate-400 font-medium"
                  >
                    No users found.
                  </td>
                </tr>

              ) : (

                /* USERS */

                filteredUsers.map((user, index) => (

                  <tr
                    key={user.id}
                    className="hover:bg-orange-50/20 transition-colors"
                  >

                    <td className="py-3.5 px-2 font-semibold text-slate-700">
                      {index + 1}
                    </td>

                    {/* AVATAR */}

                    <td className="py-3.5 px-2">

                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shadow-sm ${user.avatarBg}`}
                      >
                        {user.initials}
                      </div>

                    </td>

                    {/* NAME */}

                    <td className="py-3.5 px-3 font-bold text-sm text-slate-900 whitespace-nowrap">
                      {user.name}
                    </td>

                    {/* EMAIL */}

                    <td className="py-3.5 px-3 text-xs sm:text-sm text-slate-600 whitespace-nowrap">
                      {user.email}
                    </td>

                    {/* ROLE */}

                    <td className="py-3.5 px-3 whitespace-nowrap">
                      {renderRoleBadge(user.role)}
                    </td>

                    {/* STATUS */}

                    <td className="py-3.5 px-3 whitespace-nowrap">
                      {renderStatusBadge(user.status)}
                    </td>

                    {/* JOINED DATE */}

                    <td className="py-3.5 px-3 whitespace-nowrap">

                      <div className="leading-tight">

                        <p className="text-xs font-medium text-slate-800">
                          {user.joinedDate}
                        </p>

                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {user.relativeJoined}
                        </p>

                      </div>

                    </td>

                    {/* ACTIONS */}

                    <td className="py-3.5 px-2 whitespace-nowrap text-right">

                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setViewingUser(user)}
                          aria-label={`View ${user.name}`}
                          title="View user"
                          className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-orange-100 hover:text-orange-600 transition"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => openEditModal(user)}
                          aria-label={`Edit ${user.name}`}
                          title="Edit user"
                          className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteUser(user)}
                          disabled={deletingUserId === user.id}
                          aria-label={`Delete ${user.name}`}
                          title="Delete user"
                          className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition disabled:opacity-50"
                        >
                          {deletingUserId === user.id ? (
                            <RefreshCw className="w-4 h-4 animate-spin" />
                          ) : (
                            <Trash2 className="w-4 h-4" />
                          )}
                        </button>
                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

        {/* TABLE FOOTER */}

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">

          <p>
            Showing {filteredUsers.length > 0 ? 1 : 0} to{" "}
            {filteredUsers.length} of {users.length} users
          </p>

          <p>
            Total Registered Users:{" "}
            <span className="font-bold text-slate-800">
              {users.length}
            </span>
          </p>

        </div>

      </section>

      {/* EDIT USER MODAL */}
      {editingUser && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-100 max-w-md w-full p-5 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-base font-bold text-slate-900">Edit User</h2>
                <p className="text-xs text-slate-500 mt-1">Update user account details</p>
              </div>
              <button
                type="button"
                onClick={() => setEditingUser(null)}
                disabled={savingUser}
                aria-label="Close edit modal"
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleUpdateUser} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Name</label>
                <input
                  type="text"
                  name="name"
                  value={editForm.name}
                  onChange={handleEditChange}
                  required
                  minLength={2}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-400/30 focus:border-orange-400"
                  placeholder="Enter name"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Email</label>
                <input
                  type="email"
                  name="email"
                  value={editForm.email}
                  onChange={handleEditChange}
                  required
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-400/30 focus:border-orange-400"
                  placeholder="Enter email"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Role</label>
                  <select
                    name="role"
                    value={editForm.role}
                    onChange={handleEditChange}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-400/30"
                  >
                    <option value="User">User</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Status</label>
                  <select
                    name="status"
                    value={editForm.status}
                    onChange={handleEditChange}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-400/30"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  disabled={savingUser}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingUser}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold disabled:opacity-60"
                >
                  {savingUser ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  {savingUser ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW USER MODAL */}

      {viewingUser && (

        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-[1px] flex items-center justify-center p-4">

          <div className="bg-white rounded-2xl border border-slate-100 max-w-sm w-full p-5 shadow-xl space-y-4">

            {/* MODAL HEADER */}

            <div className="flex items-center justify-between">

              <h2 className="text-base font-bold text-slate-900">
                User Profile
              </h2>

              <button
                type="button"
                onClick={() => setViewingUser(null)}
                aria-label="Close modal"
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>

            </div>

            {/* USER DETAILS */}

            <div className="flex items-center gap-3.5 pt-1">

              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold ${viewingUser.avatarBg}`}
              >
                {viewingUser.initials}
              </div>

              <div>

                <h3 className="text-sm font-bold text-slate-900">
                  {viewingUser.name}
                </h3>

                <p className="text-xs text-slate-500">
                  {viewingUser.email}
                </p>

              </div>

            </div>

            {/* USER INFORMATION */}

            <div className="space-y-3 border-t border-slate-100 pt-4 text-xs">

              <div className="flex items-center justify-between">

                <span className="text-slate-400">
                  User ID
                </span>

                <span className="font-medium text-slate-700">
                  {viewingUser.id}
                </span>

              </div>

              <div className="flex items-center justify-between">

                <span className="text-slate-400">
                  Name
                </span>

                <span className="font-semibold text-slate-800">
                  {viewingUser.name}
                </span>

              </div>

              <div className="flex items-center justify-between">

                <span className="text-slate-400">
                  Email
                </span>

                <span className="font-medium text-slate-700">
                  {viewingUser.email}
                </span>

              </div>

              <div className="flex items-center justify-between">

                <span className="text-slate-400">
                  Role
                </span>

                {renderRoleBadge(viewingUser.role)}

              </div>

              <div className="flex items-center justify-between">

                <span className="text-slate-400">
                  Status
                </span>

                {renderStatusBadge(viewingUser.status)}

              </div>

              <div className="flex items-center justify-between">

                <span className="text-slate-400">
                  Joined On
                </span>

                <span className="font-medium text-slate-700">
                  {viewingUser.joinedDate}
                </span>

              </div>

            </div>

            {/* CLOSE BUTTON */}

            <div className="flex justify-end pt-2">

              <button
                type="button"
                onClick={() => setViewingUser(null)}
                className="px-5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold"
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default UsersPage;