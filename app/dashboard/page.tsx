
'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  Clock3,
  Compass,
  FileText,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UserRound,
  X,
  type LucideIcon,
} from 'lucide-react';


// -----------------------------------------------------------------------------
// Temporary data
// Replace this section with authenticated user and API data when ready.
// -----------------------------------------------------------------------------

type IssueStatus = 'Pending' | 'In Progress' | 'Resolved';

type Issue = {
  id: string;
  title: string;
  organisation: string;
  category: string;
  date: string;
  status: IssueStatus;
};

type Organisation = {
  id: string;
  name: string;
  type: string;
  location: string;
  initials: string;
  color: string;
};

const currentUser = {
  name: 'Alex Morgan',
  email: 'alex@example.com',
  initials: 'AM',
};

const initialIssues: Issue[] = [
  {
    id: 'FX-1024',
    title: 'Water leakage in second floor corridor',
    organisation: 'Greenwood Apartments',
    category: 'Maintenance',
    date: 'Dec 14, 2026',
    status: 'In Progress',
  },
  {
    id: 'FX-1021',
    title: 'Street light not working near entrance',
    organisation: 'Greenwood Apartments',
    category: 'Electrical',
    date: 'Dec 12, 2026',
    status: 'Pending',
  },
  {
    id: 'FX-1018',
    title: 'Broken benches in the common area',
    organisation: 'BMS Institute',
    category: 'Infrastructure',
    date: 'Dec 10, 2026',
    status: 'Resolved',
  },
  {
    id: 'FX-1012',
    title: 'Wi-Fi connectivity issue in library',
    organisation: 'BMS Institute',
    category: 'Internet',
    date: 'Dec 06, 2026',
    status: 'Resolved',
  },
];

const initialOrganisations: Organisation[] = [
  {
    id: 'org-1',
    name: 'Greenwood Apartments',
    type: 'Residential',
    location: 'Yelahanka, Bengaluru',
    initials: 'GA',
    color: 'bg-emerald-100 text-emerald-700',
  },
  {
    id: 'org-2',
    name: 'BMS Institute',
    type: 'Educational',
    location: 'Avalahalli, Bengaluru',
    initials: 'BI',
    color: 'bg-blue-100 text-blue-700',
  },
];

const navigation: {
  label: string;
  href: string;
  icon: LucideIcon;
}[] = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'My Issues', href: '/issues', icon: FileText },
  { label: 'Organisations', href: '/organisations', icon: Building2 },
  { label: 'Profile', href: '/profile', icon: UserRound },
  { label: 'Settings', href: '/settings', icon: Settings },
];

// -----------------------------------------------------------------------------
// Small reusable UI components
// -----------------------------------------------------------------------------

function StatusBadge({ status }: { status: IssueStatus }) {
  const styles: Record<IssueStatus, string> = {
    Pending: 'bg-amber-50 text-amber-700 ring-amber-200',
    'In Progress': 'bg-blue-50 text-blue-700 ring-blue-200',
    Resolved: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  };

  const dots: Record<IssueStatus, string> = {
    Pending: 'bg-amber-500',
    'In Progress': 'bg-blue-500',
    Resolved: 'bg-emerald-500',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${styles[status]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dots[status]}`} />
      {status}
    </span>
  );
}

function SectionHeading({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <div>
        <h2 className="text-base font-semibold tracking-tight text-[#17211A]">
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-sm text-[#858D86]">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}

function EmptyState({
  icon: Icon,
  title,
  description,
  href,
  action,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  action: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#E4E9E4] px-5 py-10 text-center">
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1F6F1] text-brand">
        <Icon size={20} />
      </div>
      <h3 className="text-sm font-semibold text-[#263329]">{title}</h3>
      <p className="mt-1 max-w-xs text-sm leading-6 text-[#858D86]">
        {description}
      </p>
      <Link
        href={href}
        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand transition hover:text-blue-700"
      >
        {action} <ArrowRight size={15} />
      </Link>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Dashboard
// -----------------------------------------------------------------------------

export default function DashboardPage() {
  const [issues] = useState<Issue[]>(initialIssues);
  const [organisations, setOrganisations] =
    useState<Organisation[]>(initialOrganisations);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const stats = useMemo(() => {
    const total = issues.length;
    const resolved = issues.filter(
      (issue) => issue.status === 'Resolved'
    ).length;
    const pending = issues.filter(
      (issue) => issue.status === 'Pending'
    ).length;
    const inProgress = issues.filter(
      (issue) => issue.status === 'In Progress'
    ).length;

    return {
      total,
      resolved,
      pending,
      inProgress,
      progress: total ? Math.round((resolved / total) * 100) : 0,
    };
  }, [issues]);

  const filteredIssues = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return issues.slice(0, 4);

    return issues.filter((issue) =>
      `${issue.title} ${issue.organisation} ${issue.category} ${issue.id}`
        .toLowerCase()
        .includes(query)
    );
  }, [issues, searchQuery]);

  function removeOrganisation(id: string) {
    setOrganisations((current) =>
      current.filter((organisation) => organisation.id !== id)
    );
  }

  const statItems = [
    {
      label: 'Total reports',
      value: stats.total,
      icon: FileText,
      note: 'Issues you have reported',
      iconStyle: 'bg-[#EEF5EF] text-[#39834C]',
    },
    {
      label: 'Resolved',
      value: stats.resolved,
      icon: CheckCircle2,
      note: 'Successfully taken care of',
      iconStyle: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'In progress',
      value: stats.inProgress,
      icon: Activity,
      note: 'Currently being addressed',
      iconStyle: 'bg-blue-50 text-blue-600',
    },
    {
      label: 'Pending',
      value: stats.pending,
      icon: Clock3,
      note: 'Awaiting action',
      iconStyle: 'bg-amber-50 text-amber-600',
    },
  ];

  const quickActions = [
    {
      label: 'Report an issue',
      description: 'Let your organisation know about a problem.',
      icon: Plus,
      href: '/issues/new',
      primary: true,
    },
    {
      label: 'Explore organisations',
      description: 'Find places and communities around you.',
      icon: Compass,
      href: '/organisations',
      primary: false,
    },
    {
      label: 'View my issues',
      description: 'Track the reports you have submitted.',
      icon: FileText,
      href: '/issues',
      primary: false,
    },
    {
      label: 'Create an organisation',
      description: 'Set up a space and start managing issues.',
      icon: Building2,
      href: '/organisations/new',
      primary: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F9F7] text-[#17211A]">
      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <button
          aria-label="Close navigation"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[250px] flex-col border-r border-[#E9EDE9] bg-white transition-transform duration-300 lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-[76px] items-center justify-between border-b border-[#EDF0ED] px-6">
            <Link href="/" className="font-display text-xl font-bold">Fix<span className="text-brand">ora</span></Link>

          <button
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-lg p-2 text-[#858D86] hover:bg-[#F4F6F4] lg:hidden"
            aria-label="Close menu"
          >
            <X size={19} />
          </button>
        </div>

        <div className="px-4 pt-7">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#A0A8A0]">
            Workspace
          </p>

          <nav className="space-y-1">
            {navigation.map(({ label, href, icon: Icon }) => {
              const active = label === 'Dashboard';

              return (
                <Link
                  key={label}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                        ? 'bg-brand/10 text-brand'
                        : 'text-[#727B73] hover:bg-brand/5 hover:text-brand'
                    }`}
                >
                  <Icon size={18} strokeWidth={1.8} />
                  {label}
                  {active && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-brand" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-9 px-4">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#A0A8A0]">
            Your space
          </p>

          <Link
            href="/organisations"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#727B73] transition hover:bg-[#F6F8F6] hover:text-[#263329]"
          >
            <Compass size={18} strokeWidth={1.8} />
            Discover organisations
          </Link>
        </div>

        <div className="mt-auto p-4">
          <div className="mb-4 rounded-xl border border-[#E8EEE8] bg-blue-50 p-4">
            <div className="mb-2 flex items-center gap-2 text-brand">
              <Sparkles size={16} />
              <span className="text-xs font-semibold">Make a difference</span>
            </div>
            <p className="text-xs leading-5 text-[#7C867D]">
              Every report helps make your community a better place.
            </p>
            <Link
              href="/issues/new"
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
            >
              Report an issue <ArrowUpRight size={13} />
            </Link>
          </div>

          <button
            className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition hover:bg-[#F6F8F6]"
            // Connect your existing sign-out function here.
            onClick={() => {
              window.location.href = '/login';
            }}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E9F1E9] text-xs font-bold text-[#39834C]">
              {currentUser.initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-[#263329]">
                {currentUser.name}
              </p>
              <p className="truncate text-xs text-[#929A92]">
                {currentUser.email}
              </p>
            </div>
            <LogOut size={16} className="text-[#9AA29A]" />
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div className="min-h-screen lg:pl-[250px]">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#E9EDE9] bg-white/90 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-lg p-2 text-[#59645A] hover:bg-[#F3F6F3] lg:hidden"
              aria-label="Open navigation"
            >
              <Menu size={21} />
            </button>
            <div>
              <p className="text-sm font-semibold text-[#263329]">
                Resident workspace
              </p>
              <p className="hidden text-xs text-[#9AA29A] sm:block">
                Your personal overview
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="relative hidden sm:block">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9AA29A]"
              />
              <input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search your reports..."
                className="h-9 w-52 rounded-lg border border-[#E9EDE9] bg-[#FAFBFA] pl-9 pr-3 text-xs outline-none transition placeholder:text-[#A4ACA4] focus:border-[#8EBB96] focus:bg-white"
              />
            </div>

            <button
              aria-label="Notifications"
              className="relative rounded-lg p-2 text-[#727B73] transition hover:bg-[#F3F6F3]"
            >
              <Bell size={19} strokeWidth={1.8} />
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#E18B4B] ring-2 ring-white" />
            </button>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E9F1E9] text-xs font-bold text-brand">
              {currentUser.initials}
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
          {/* Welcome */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
          >
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-brand" />
                <p className="text-xs font-medium tracking-wide text-[#7E897F]">
                  MONDAY, DECEMBER 15, 2026
                </p>
              </div>
              <h1 className="text-[28px] font-semibold tracking-tight text-[#17211A] sm:text-[34px]">
                Good to see you, {currentUser.name.split(' ')[0]}.
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[#828C83]">
                Here&apos;s what&apos;s happening with the issues you&apos;ve
                reported and the organisations you follow.
              </p>
            </div>

            <Link
              href="/issues/new"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-brand px-5 text-sm font-semibold text-white shadow-sm shadow-[#25843E]/10 transition hover:bg-brand/90 active:scale-[0.98]"
            >
              <Plus size={17} />
              Report an issue
            </Link>
          </motion.section>

          {/* Statistics */}
          <section className="mb-10">
            <SectionHeading
              title="Your activity"
              description="A snapshot of the issues you've reported."
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {statItems.map((stat, index) => {
                const Icon = stat.icon;

                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.06, duration: 0.35 }}
                    className="rounded-xl border border-[#E8EDE8] bg-white p-5"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-[#7E887F]">
                          {stat.label}
                        </p>
                        <p className="mt-3 text-[30px] font-semibold leading-none tracking-tight text-[#17211A]">
                          {stat.value}
                        </p>
                      </div>
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.iconStyle}`}
                      >
                        <Icon size={19} strokeWidth={1.8} />
                      </div>
                    </div>
                    <p className="mt-4 text-xs text-[#9AA29A]">{stat.note}</p>
                  </motion.div>
                );
              })}
            </div>
          </section>

          {/* Main content grid */}
          <div className="grid grid-cols-1 items-start gap-7 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.85fr)]">
            {/* Recent issues */}
            <section className="min-w-0">
              <SectionHeading
                title="Recent reports"
                description="Keep track of the issues you've raised."
                action={
                  <Link
                    href="/issues"
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-brand transition hover:text-brand/90"
                  >
                    View all <ArrowRight size={14} />
                  </Link>
                }
              />

              <div className="overflow-hidden rounded-xl border border-[#E8EDE8] bg-white">
                <div className="hidden grid-cols-[minmax(0,1fr)_110px_110px] gap-3 border-b border-[#EDF0ED] bg-[#FBFCFB] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[#A0A8A0] sm:grid">
                  <span>Issue</span>
                  <span>Status</span>
                  <span className="text-right">Reported</span>
                </div>

                {filteredIssues.length > 0 ? (
                  <div className="divide-y divide-[#EDF0ED]">
                    {filteredIssues.map((issue) => (
                      <Link
                        href={`/issues/${issue.id}`}
                        key={issue.id}
                        className="group grid grid-cols-1 gap-3 px-5 py-4 transition hover:bg-[#FBFCFB] sm:grid-cols-[minmax(0,1fr)_110px_110px] sm:items-center"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="truncate text-sm font-semibold text-[#263329] transition group-hover:text-brand">
                              {issue.title}
                            </p>
                            <ArrowUpRight
                              size={14}
                              className="hidden shrink-0 text-[#B1B9B1] transition group-hover:text-brand sm:block"
                            />
                          </div>
                          <p className="mt-1 truncate text-xs text-[#929A92]">
                            {issue.id} <span className="mx-1.5">·</span>
                            {issue.organisation}
                            <span className="mx-1.5">·</span>
                            {issue.category}
                          </p>
                        </div>

                        <div className="flex items-center justify-between sm:block">
                          <span className="text-[11px] text-[#A0A8A0] sm:hidden">
                            Status
                          </span>
                          <StatusBadge status={issue.status} />
                        </div>

                        <p className="text-right text-xs text-[#929A92]">
                          {issue.date}
                        </p>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="px-5 py-10 text-center">
                    <Search
                      size={22}
                      className="mx-auto mb-3 text-[#A4ACA4]"
                    />
                    <p className="text-sm font-medium text-[#263329]">
                      No matching reports
                    </p>
                    <p className="mt-1 text-xs text-[#929A92]">
                      Try a different search term.
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* Right column */}
            <div className="space-y-8">
              {/* Resolution progress */}
              <section>
                <SectionHeading
                  title="Resolution progress"
                  description="Your resolved reports so far."
                />

                <div className="rounded-xl border border-[#E8EDE8] bg-white p-5">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-[32px] font-semibold tracking-tight text-[#17211A]">
                        {stats.progress}%
                      </p>
                      <p className="mt-1 text-xs text-[#929A92]">
                        Resolution rate
                      </p>
                    </div>
                    <div className="mb-1 flex items-center gap-1 text-xs font-medium text-brand">
                      <Check size={14} />
                      {stats.resolved} resolved
                    </div>
                  </div>

                  <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#EDF2ED]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${stats.progress}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full rounded-full bg-brand"
                    />
                  </div>

                  <div className="mt-4 flex justify-between text-xs text-[#929A92]">
                    <span>{stats.resolved} resolved</span>
                    <span>{stats.total} total reports</span>
                  </div>
                </div>
              </section>

              {/* Favourite organisations */}
              <section>
                <SectionHeading
                  title="Your organisations"
                  description="Places you've chosen to follow."
                  action={
                    <Link
                      href="/organisations"
                      className="text-xs font-semibold text-brand hover:bg-blue-50"
                    >
                      Explore
                    </Link>
                  }
                />

                <div className="overflow-hidden rounded-xl border border-[#E8EDE8] bg-white">
                  {organisations.length > 0 ? (
                    <div className="divide-y divide-[#EDF0ED]">
                      {organisations.map((org) => (
                        <div
                          key={org.id}
                          className="group flex items-center gap-3 px-4 py-4"
                        >
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${org.color}`}
                          >
                            {org.initials}
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-[#263329]">
                              {org.name}
                            </p>
                            <p className="mt-1 flex items-center gap-1 truncate text-xs text-[#929A92]">
                              {org.type}
                              <span>·</span>
                              <MapPin size={11} />
                              {org.location}
                            </p>
                          </div>

                          <button
                            onClick={() => removeOrganisation(org.id)}
                            title={`Remove ${org.name} from favourites`}
                            aria-label={`Remove ${org.name} from favourites`}
                            className="rounded-lg p-2 text-[#B1B9B1] opacity-100 transition hover:bg-red-50 hover:text-red-500 sm:opacity-0 sm:group-hover:opacity-100"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4">
                      <EmptyState
                        icon={Building2}
                        title="No organisations yet"
                        description="Discover organisations and add the places that matter to you."
                        href="/organisations"
                        action="Explore organisations"
                      />
                    </div>
                  )}

                  <Link
                    href="/organisations"
                    className="flex items-center justify-center gap-2 border-t border-[#EDF0ED] px-4 py-3 text-xs font-semibold text-brand transition hover:bg-[#FAFCFA]"
                  >
                    <Plus size={14} />
                    Find more organisations
                  </Link>
                </div>
              </section>
            </div>
          </div>

          {/* Quick actions */}
          <section className="mt-10">
            <SectionHeading
              title="Quick actions"
              description="A few things you can do on Fixora."
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon;

                return (
                  <motion.div
                    key={action.label}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={action.href}
                      className={`group flex h-full min-h-[130px] flex-col justify-between rounded-xl border p-4 transition ${
                        action.primary
                            ? 'border-brand bg-brand text-white hover:bg-brand/90'
                            : 'border-[#E8EDE8] bg-white text-[#263329] hover:border-brand/30 hover:bg-brand/5'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <Icon
                          size={20}
                          className={
                            action.primary
                              ? 'text-white'
                              : 'text-brand'
                          }
                        />
                        <ArrowUpRight
                          size={16}
                          className={`transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                            action.primary
                              ? 'text-white/70'
                              : 'text-[#A2ACA2]'
                          }`}
                        />
                      </div>

                      <div className="mt-5">
                        <p className="text-sm font-semibold">
                          {action.label}
                        </p>
                        <p
                          className={`mt-1 text-xs leading-5 ${
                            action.primary
                              ? 'text-white/75'
                              : 'text-[#929A92]'
                          }`}
                        >
                          {action.description}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </section>

          {/* Footer */}
          <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#E8EDE8] pt-6 text-xs text-[#A0A8A0] sm:flex-row">
            <p>© 2026 Fixora. Better communities start with a report.</p>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 transition hover:text-[#39834C]"
            >
              <CircleHelp size={14} />
              Need help?
            </Link>
          </footer>
        </main>
      </div>
    </div>
  );
}
