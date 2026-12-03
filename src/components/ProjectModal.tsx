import { useEffect, useState } from 'react';
import { Check, ExternalLink, Pencil, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

interface ExpenseEntry {
  id: number;
  label: string;
  amount: number;
}

interface TodoTask {
  id: number;
  text: string;
  done: boolean;
}

const INITIAL_EXPENSES: ExpenseEntry[] = [
  { id: 1, label: 'Python Reference Book', amount: 450 },
  { id: 2, label: 'Campus Lunch', amount: 120 },
  { id: 3, label: 'Notebook & Stationery', amount: 85 },
];

const INITIAL_TODOS: TodoTask[] = [
  { id: 1, text: 'Review AIML lecture notes', done: true },
  { id: 2, text: 'Push Expense Tracker updates to GitHub', done: false },
  { id: 3, text: 'Practice Python list comprehensions', done: false },
];

function ExpenseTrackerSandbox() {
  const [expenses, setExpenses] = useState<ExpenseEntry[]>(INITIAL_EXPENSES);
  const [label, setLabel] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  const total = expenses.reduce((sum, entry) => sum + entry.amount, 0);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = label.trim();
    const parsed = Number(amount);
    if (!trimmed) {
      setError('Enter an expense description.');
      return;
    }
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setError('Enter a valid amount greater than zero.');
      return;
    }
    setExpenses((prev) => [...prev, { id: Date.now(), label: trimmed, amount: parsed }]);
    setLabel('');
    setAmount('');
    setError('');
  };

  return (
    <div className="rounded-xl border border-zinc-800 bg-[#070709] p-5">
      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
        <p className="font-mono text-xs text-[#F2B705]">python expense_tracker.py</p>
        <button
          type="button"
          onClick={() => {
            setExpenses(INITIAL_EXPENSES);
            setError('');
          }}
          className="inline-flex items-center gap-1.5 text-xs text-zinc-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] rounded"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      <form onSubmit={handleAdd} className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-12">
        <input
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="Expense item (e.g. Bus pass)"
          aria-label="Expense description"
          className="sm:col-span-6 min-h-[42px] rounded-lg border border-zinc-800 bg-[#101114] px-3 text-sm text-[#F4F4F6] placeholder:text-zinc-500 focus:border-[#F2B705] focus:outline-none"
        />
        <input
          type="number"
          step="0.01"
          min="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount"
          aria-label="Expense amount"
          className="sm:col-span-3 min-h-[42px] rounded-lg border border-zinc-800 bg-[#101114] px-3 font-mono text-sm text-[#F4F4F6] placeholder:text-zinc-500 focus:border-[#F2B705] focus:outline-none"
        />
        <button
          type="submit"
          className="sm:col-span-3 inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#F2B705] px-4 text-sm font-semibold text-[#070709] transition-colors hover:bg-[#f7c839]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add</span>
        </button>
      </form>

      {error && <p className="mt-2 text-xs text-rose-400">{error}</p>}

      <div className="mt-4 divide-y divide-zinc-800/70 border-y border-zinc-800/70 font-mono text-sm">
        {expenses.length === 0 ? (
          <p className="py-4 text-center text-xs text-zinc-500">No expenses logged yet.</p>
        ) : (
          expenses.map((item) => (
            <div key={item.id} className="flex items-center justify-between py-2.5">
              <span className="text-zinc-300 truncate pr-4">{item.label}</span>
              <span className="tabular-nums text-zinc-100 shrink-0">
                ₹{item.amount.toFixed(2)}
              </span>
            </div>
          ))
        )}
      </div>

      <div className="mt-4 flex items-center justify-between font-mono text-sm">
        <span className="text-zinc-400">Total Expenses</span>
        <span className="text-lg font-semibold text-[#F2B705] tabular-nums">
          ₹{total.toFixed(2)}
        </span>
      </div>
    </div>
  );
}

function TodoCrudSandbox() {
  const [tasks, setTasks] = useState<TodoTask[]>(INITIAL_TODOS);
  const [newTask, setNewTask] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTask.trim();
    if (!trimmed) return;
    setTasks((prev) => [{ id: Date.now(), text: trimmed, done: false }, ...prev]);
    setNewTask('');
  };

  const handleToggle = (id: number) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    );
  };

  const handleStartEdit = (task: TodoTask) => {
    setEditingId(task.id);
    setEditingText(task.text);
  };

  const handleSaveEdit = (id: number) => {
    const trimmed = editingText.trim();
    if (!trimmed) return;
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, text: trimmed } : task))
    );
    setEditingId(null);
    setEditingText('');
  };

  const handleDelete = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <div className="rounded-xl border border-zinc-800 bg-[#070709] p-5">
      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
        <p className="text-xs font-medium text-[#F2B705]">
          Interactive Full-CRUD Demo · {tasks.filter((t) => !t.done).length} remaining
        </p>
        <button
          type="button"
          onClick={() => {
            setTasks(INITIAL_TODOS);
            setEditingId(null);
          }}
          className="inline-flex items-center gap-1.5 text-xs text-zinc-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] rounded"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      <form onSubmit={handleCreate} className="mt-4 flex gap-3">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task..."
          aria-label="New task title"
          className="flex-1 min-h-[42px] rounded-lg border border-zinc-800 bg-[#101114] px-3 text-sm text-[#F4F4F6] placeholder:text-zinc-500 focus:border-[#F2B705] focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#F2B705] px-4 text-sm font-semibold text-[#070709] whitespace-nowrap shrink-0 transition-colors hover:bg-[#f7c839]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Create</span>
        </button>
      </form>

      <ul className="mt-4 divide-y divide-zinc-800/70 border-t border-zinc-800/70">
        {tasks.length === 0 ? (
          <li className="py-5 text-center text-xs text-zinc-500">
            All tasks cleared. Add a task above to test Create.
          </li>
        ) : (
          tasks.map((task) => (
            <li key={task.id} className="flex items-center justify-between gap-3 py-2.5">
              {editingId === task.id ? (
                <div className="flex flex-1 items-center gap-2">
                  <input
                    type="text"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSaveEdit(task.id);
                      if (e.key === 'Escape') setEditingId(null);
                    }}
                    aria-label="Edit task title"
                    className="flex-1 min-h-[36px] rounded-md border border-[#F2B705] bg-[#101114] px-2.5 text-sm text-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleSaveEdit(task.id)}
                    aria-label="Save edited task"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#F2B705] text-[#070709]"
                  >
                    <Check className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => handleToggle(task.id)}
                    className="flex flex-1 items-center gap-3 text-left min-h-[36px]"
                  >
                    <span
                      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                        task.done
                          ? 'border-[#F2B705] bg-[#F2B705] text-[#070709]'
                          : 'border-zinc-600 bg-transparent'
                      }`}
                    >
                      {task.done && <Check className="h-3.5 w-3.5" />}
                    </span>
                    <span
                      className={`text-sm transition-colors ${
                        task.done ? 'line-through text-zinc-500' : 'text-zinc-200'
                      }`}
                    >
                      {task.text}
                    </span>
                  </button>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleStartEdit(task)}
                      aria-label={`Edit ${task.text}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(task.id)}
                      aria-label={`Delete ${task.text}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-rose-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </>
              )}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-800 bg-[#101114] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#F2B705]">{project.meta}</p>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-2xl font-bold text-[#F4F4F6] sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-[#070709] text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
          {project.details}
        </p>

        <ul className="mt-5 space-y-2 text-sm text-zinc-400">
          {project.highlights.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#F2B705]" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6">
          {project.id === 'expense-tracker' ? (
            <ExpenseTrackerSandbox />
          ) : (
            <TodoCrudSandbox />
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800/80 pt-5">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#F2B705] px-5 py-2.5 text-sm font-semibold text-[#070709] transition-colors hover:bg-[#f7c839]"
            >
              <span>Open GitHub Repository</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <span className="text-xs text-zinc-400">
              Built with Google AI Studio · Full CRUD Workflow
            </span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-zinc-800 px-5 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
