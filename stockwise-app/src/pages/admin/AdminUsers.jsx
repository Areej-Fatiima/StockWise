import { useEffect, useState } from 'react';
import { fetchAllUsers, approveUserApi, deleteUserApi, updateUserPasswordApi } from '../../utils/api';
import { showToast } from '../../utils/toast';

export function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [passwordModalUser, setPasswordModalUser] = useState(null);
  const [newPassword, setNewPassword] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await fetchAllUsers();
        setUsers(data);
      } catch (error) {
        showToast(error.message, 'error');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleApprove = async (id) => {
    try {
      await approveUserApi(id);
      setUsers((prev) =>
        prev.map((u) =>
          (u._id || u.id) === id ? { ...u, isApproved: true } : u,
        ),
      );
      showToast('User approved successfully', 'success');
    } catch (error) {
      showToast(error.message, 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await deleteUserApi(id);
      setUsers((prev) => prev.filter((u) => (u._id || u.id) !== id));
      showToast('User deleted successfully', 'success');
    } catch (error) {
      showToast(error.message, 'error');
    }
  };

  const openPasswordModal = (user) => {
    setPasswordModalUser(user);
    setNewPassword('');
  };

  const closePasswordModal = () => {
    setPasswordModalUser(null);
    setNewPassword('');
  };

  const handleSavePassword = async () => {
    if (!newPassword || newPassword.length < 6) {
      showToast('Password must be at least 6 characters', 'error');
      return;
    }
    const id = passwordModalUser._id || passwordModalUser.id;
    try {
      setSavingPassword(true);
      await updateUserPasswordApi(id, newPassword);
      showToast('Password updated successfully', 'success');
      closePasswordModal();
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Staff Accounts</h1>
      <p className="text-slate-500 mb-6">Approve, reject, and update staff accounts.</p>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900">Users</h2>
          {loading && <span className="text-xs text-slate-500">Loading...</span>}
        </div>
        {users.length === 0 && !loading ? (
          <div className="p-12 text-center text-slate-500">
            <p className="font-medium">No users yet</p>
            <p className="text-sm mt-1">New staff accounts will appear here after signup.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wide">Email</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wide">Role</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wide">Status</th>
                  <th className="text-right px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => {
                  const id = user._id || user.id;
                  const isAdmin = user.role === 'admin';
                  const isApproved = Boolean(user.isApproved);
                  return (
                    <tr key={id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 text-sm text-slate-900">{user.email}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{user.role}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            isApproved
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                              : 'bg-amber-50 text-amber-700 border border-amber-100'
                          }`}
                        >
                          {isApproved ? 'Approved' : 'Waiting approval'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right text-sm">
                        <div className="inline-flex gap-2">
                          {!isApproved && !isAdmin && (
                            <button
                              onClick={() => handleApprove(id)}
                              className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors"
                            >
                              Approve
                            </button>
                          )}
                          {!isAdmin && (
                            <button
                              onClick={() => openPasswordModal(user)}
                              className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                            >
                              Set Password
                            </button>
                          )}
                          {!isAdmin && (
                            <button
                              onClick={() => handleDelete(id)}
                              className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 text-xs font-semibold hover:bg-red-100 transition-colors"
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {passwordModalUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 w-full max-w-sm p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-1">Set password</h3>
            <p className="text-sm text-slate-500 mb-4">Set a new password for {passwordModalUser.email}</p>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New password"
              className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50/50 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all mb-4"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={closePasswordModal}
                className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSavePassword}
                disabled={savingPassword}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {savingPassword ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

