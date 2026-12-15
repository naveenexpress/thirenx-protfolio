import { useState } from 'react';
import toast from 'react-hot-toast';
import { CheckCheck, Loader2, Mail, Trash2 } from 'lucide-react';
import { contactApi } from '../../services/api';

const STATUS_STYLES = {
  unread: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
  read: 'bg-slate-500/15 text-slate-600 dark:text-slate-300',
  replied: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
};

export default function MessagesTab({ messages = [], onRefresh }) {
  const [filter, setFilter] = useState('all');
  const [busyId, setBusyId] = useState(null);

  const visibleMessages = messages.filter((m) =>
    filter === 'all' ? true : m.status === filter
  );

  const handleStatusChange = async (id, status) => {
    setBusyId(id);
    try {
      await contactApi.updateStatus(id, status);
      toast.success(`Marked as ${status}`);
      await onRefresh();
    } catch (err) {
      toast.error(err.message || 'Failed to update status');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this contact message permanently?')) return;
    setBusyId(id);
    try {
      await contactApi.remove(id);
      toast.success('Message deleted');
      await onRefresh();
    } catch (err) {
      toast.error(err.message || 'Failed to delete message');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Contact Messages
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Review inquiries submitted through your portfolio contact form.
          </p>
        </div>

        <div className="flex gap-2">
          {['all', 'unread', 'read', 'replied'].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                filter === status
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {visibleMessages.length === 0 ? (
        <div className="glass-card rounded-2xl p-10 text-center text-sm text-slate-500 dark:text-slate-400">
          <Mail className="mx-auto mb-2 h-8 w-8 text-slate-400" />
          No messages in this view.
        </div>
      ) : (
        <div className="space-y-4">
          {visibleMessages.map((msg) => (
            <div key={msg._id} className="glass-card rounded-2xl p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {msg.subject}
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                        STATUS_STYLES[msg.status] || STATUS_STYLES.unread
                      }`}
                    >
                      {msg.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    From <span className="font-semibold text-slate-700 dark:text-slate-200">{msg.name}</span> ({msg.email}) •{' '}
                    {new Date(msg.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {msg.status !== 'read' && (
                    <button
                      type="button"
                      disabled={busyId === msg._id}
                      onClick={() => handleStatusChange(msg._id, 'read')}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-indigo-500 dark:border-slate-700 dark:text-slate-300"
                    >
                      <CheckCheck className="h-3.5 w-3.5" />
                      Mark Read
                    </button>
                  )}
                  {msg.status !== 'replied' && (
                    <button
                      type="button"
                      disabled={busyId === msg._id}
                      onClick={() => handleStatusChange(msg._id, 'replied')}
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400"
                    >
                      Mark Replied
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={busyId === msg._id}
                    onClick={() => handleDelete(msg._id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-xs font-semibold text-rose-600 dark:text-rose-400"
                  >
                    {busyId === msg._id ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Trash2 className="h-3.5 w-3.5" />
                    )}
                    Delete
                  </button>
                </div>
              </div>

              <p className="mt-4 whitespace-pre-line rounded-xl bg-slate-100/80 p-4 text-sm text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
