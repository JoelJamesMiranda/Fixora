
'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'motion/react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Building2,
  CheckCircle2,
  ChevronDown,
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
  Star,
  UserRound,
  X,
  type LucideIcon,
} from 'lucide-react';

type IssueStatus = 'Pending' | 'In Progress' | 'Resolved';

type Issue = {
  id: string;
  title: string;
  description: string;
  category: string;
  reportedBy: string;
  date: string;
  status: IssueStatus;
};

type Organisation = {
  id: string;
  name: string;
  type: string;
  location: string;
  address: string;
  description: string;
};

const currentUser = {
  name: 'Alex Morgan',
  email: 'alex@example.com',
  initials: 'AM',
};

// Temporary organisation data.
// Replace with data fetched using orgId from the route.
const organisations: Organisation[] = [
  {
    id: 'org-1',
    name: 'BMS Institute of Technology',
    type: 'Educational',
    location: 'Avalahalli, Bengaluru',
    address: 'Doddaballapur Main Road, Avalahalli, Bengaluru, Karnataka',
    description:
      'An educational institution focused on providing quality learning and a better campus experience for its students and staff.',
  },
  {
    id: 'org-2',
    name: 'Greenwood Apartments',
    type: 'Residential',
    location: 'Yelahanka, Bengaluru',
    address: 'Yelahanka, Bengaluru, Karnataka',
    description:
      'A residential community working together to maintain a safe, clean and comfortable living environment.',
  },
  {
    id: 'org-3',
    name: 'North Campus Hostel',
    type: 'Hostel',
    location: 'Yelahanka, Bengaluru',
    address: 'Yelahanka, Bengaluru, Karnataka',
    description:
      'A student residence focused on creating a comfortable and well-maintained living space.',
  },
];

const initialIssues: Issue[] = [
  {
    id: 'FX-1024',
    title: 'Water leakage in second floor corridor',
    description:
      'There is continuous water leakage near the second floor corridor.',
    category: 'Maintenance',
    reportedBy: 'Rahul S.',
    date: 'Dec 14, 2026',
    status: 'In Progress',
  },
  {
    id: 'FX-1021',
    title: 'Street light not working near entrance',
    description:
      'The street light near the main entrance has stopped working.',
    category: 'Electrical',
    reportedBy: 'Priya M.',
    date: 'Dec 12, 2026',
    status: 'Pending',
  },
  {
    id: 'FX-1018',
    title: 'Broken benches in the common area',
    description:
      'A few benches in the common area are damaged and need repair.',
    category: 'Infrastructure',
    reportedBy: 'Alex Morgan',
    date: 'Dec 10, 2026',
    status: 'Resolved',
  },
  {
    id: 'FX-1012',
    title: 'Wi-Fi connectivity issue in library',
    description:
      'The Wi-Fi connection is unstable in the library.',
    category: 'Internet',
    reportedBy: 'Sneha R.',
    date: 'Dec 06, 2026',
    status: 'Resolved',
  },
  {
    id: 'FX-1008',
    title: 'Washroom maintenance required',
    description:
      'The washroom on the ground floor needs maintenance.',
    category: 'Maintenance',
    reportedBy: 'Kiran P.',
    date: 'Dec 04, 2026',
    status: 'Pending',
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

const statusStyles: Record<IssueStatus, string> = {
  Pending: 'bg-amber-50 text-amber-700',
  'In Progress': 'bg-blue-50 text-blue-700',
  Resolved: 'bg-emerald-50 text-emerald-700',
};

function StatusBadge({ status }: { status: IssueStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[status]}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === 'Pending'
            ? 'bg-amber-500'
            : status === 'In Progress'
              ? 'bg-blue-500'
              : 'bg-emerald-500'
        }`}
      />
      {status}
    </span>
  );
}

export default function OrganisationDetailPage() {
  const params = useParams<{ orgId: string }>();
  const orgId = params.orgId;

  const organisation = organisations.find((org) => org.id === orgId);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isFavourite, setIsFavourite] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [issues, setIssues] = useState<Issue[]>(initialIssues);

  // Temporary role flag.
  // Replace with the authenticated user's membership/role from your API.
  const isAdmin = false;

  const stats = useMemo(() => {
    return {
      total: issues.length,
      pending: issues.filter((issue) => issue.status === 'Pending').length,
      inProgress: issues.filter(
        (issue) => issue.status === 'In Progress'
      ).length,
      resolved: issues.filter((issue) => issue.status === 'Resolved').length,
    };
  }, [issues]);

  const filteredIssues = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return issues.filter((issue) => {
      const matchesSearch =
        !query ||
        `${issue.title} ${issue.description} ${issue.category} ${issue.id} ${issue.reportedBy}`
          .toLowerCase()
          .includes(query);

      const matchesStatus =
        activeFilter === 'All' || issue.status === activeFilter;

      return matchesSearch && matchesStatus;
    });
  }, [issues, searchQuery, activeFilter]);

  function updateIssueStatus(id: string, status: IssueStatus) {
    setIssues((current) =>
      current.map((issue) =>
        issue.id === id ? { ...issue, status } : issue
      )
    );
  }

  if (!organisation) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F9F7] px-5">
        <div className="max-w-md text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#F1F6F1] text-brand">
            <Building2 size={22} />
          </div>

          <h1 className="mt-5 text-xl font-semibold tracking-tight text-[#17211A]">
            Organisation not found
          </h1>

          <p className="mt-2 text-sm leading-6 text-[#858D86]">
            This organisation may have been removed or the link may be
            incorrect.
          </p>

          <Link
            href="/organisations"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
          >
            <ArrowLeft size={15} />
            Back to organisations
          </Link>
        </div>
      </div>
    );
  }

  const statItems = [
    {
      label: 'Total reports',
      value: stats.total,
      icon: FileText,
      note: 'All reported issues',
    },
    {
      label: 'Pending',
      value: stats.pending,
      icon: Clock3,
      note: 'Awaiting action',
    },
    {
      label: 'In progress',
      value: stats.inProgress,
      icon: Activity,
      note: 'Being addressed',
    },
    {
      label: 'Resolved',
      value: stats.resolved,
      icon: CheckCircle2,
      note: 'Successfully resolved',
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
          <Link href="/" className="font-display text-xl font-bold">
            Fix<span className="text-brand">ora</span>
          </Link>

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
              const active = label === 'Organisations';

              return (
                <Link
                  key={label}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    active
                      ? 'bg-[#F1F6F1] text-[#263329]'
                      : 'text-[#727B73] hover:bg-[#F6F8F6] hover:text-brand'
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
          <div className="mb-4 rounded-xl border border-[#E8EEE8] bg-[#F1F6F1] p-4">
            <div className="mb-2 flex items-center gap-2 text-brand">
              <Building2 size={16} />
              <span className="text-xs font-semibold">
                Better communities
              </span>
            </div>

            <p className="text-xs leading-5 text-[#7C867D]">
              Every report helps make your community a better place.
            </p>
          </div>

          <button
            className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition hover:bg-[#F6F8F6]"
            onClick={() => {
              window.location.href = '/login';
            }}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E9F1E9] text-xs font-bold text-brand">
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
                Organisation overview
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button
              aria-label="Notifications"
              className="relative rounded-lg p-2 text-[#727B73] transition hover:bg-[#F3F6F3]"
            >
              <Bell size={19} strokeWidth={1.8} />
            </button>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E9F1E9] text-xs font-bold text-brand">
              {currentUser.initials}
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
          {/* Back navigation */}
          <Link
            href="/organisations"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#858D86] transition hover:text-brand"
          >
            <ArrowLeft size={16} />
            All organisations
          </Link>

          {/* Organisation heading */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-9"
          >
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
              <div className="flex min-w-0 items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#E9F1E9] text-brand">
                  <Building2 size={25} strokeWidth={1.7} />
                </div>

                <div className="min-w-0">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#F1F6F1] px-2.5 py-1 text-[11px] font-semibold text-brand">
                      {organisation.type}
                    </span>

                    {isAdmin && (
                      <span className="rounded-full bg-[#F1F6F1] px-2.5 py-1 text-[11px] font-semibold text-brand">
                        Administrator
                      </span>
                    )}
                  </div>

                  <h1 className="text-[26px] font-semibold tracking-tight text-[#17211A] sm:text-[32px]">
                    {organisation.name}
                  </h1>

                  <p className="mt-2 flex items-center gap-1.5 text-sm text-[#858D86]">
                    <MapPin size={15} />
                    {organisation.location}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  onClick={() => setIsFavourite((current) => !current)}
                  className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-3.5 text-sm font-medium transition ${
                    isFavourite
                      ? 'border-[#D8E8D9] bg-[#F1F6F1] text-brand'
                      : 'border-[#E4EAE4] bg-white text-[#727B73] hover:bg-[#FBFCFB]'
                  }`}
                >
                  <Star
                    size={16}
                    fill={isFavourite ? 'currentColor' : 'none'}
                  />
                  {isFavourite ? 'Following' : 'Follow'}
                </button>

                {isAdmin && (
                  <Link
                    href={`/organisations/${orgId}/settings`}
                    className="inline-flex h-10 items-center justify-center rounded-lg border border-[#E4EAE4] bg-white px-3.5 text-sm font-medium text-[#59645A] transition hover:bg-[#FBFCFB]"
                  >
                    Settings
                  </Link>
                )}
              </div>
            </div>

            {organisation.description && (
              <p className="mt-5 max-w-3xl text-sm leading-7 text-[#727B73]">
                {organisation.description}
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E8EDE8] pt-4 text-xs text-[#929A92]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} />
                {organisation.address}
              </span>
            </div>
          </motion.section>

          {/* Statistics */}
          <section className="mb-10">
            <div className="mb-5">
              <h2 className="text-base font-semibold tracking-tight text-[#17211A]">
                Issue overview
              </h2>
              <p className="mt-1 text-sm text-[#858D86]">
                A snapshot of reported issues in this organisation.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
              {statItems.map((stat, index) => {
                const Icon = stat.icon;

                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.06 }}
                    className="rounded-xl border border-[#E8EDE8] bg-white p-4 sm:p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-medium text-[#7E887F] sm:text-sm">
                        {stat.label}
                      </p>

                      <Icon
                        size={18}
                        strokeWidth={1.8}
                        className="shrink-0 text-brand"
                      />
                    </div>

                    <p className="mt-3 text-[28px] font-semibold leading-none tracking-tight text-[#17211A]">
                      {stat.value}
                    </p>

                    <p className="mt-3 text-xs text-[#929A92]">
                      {stat.note}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </section>

          {/* Issues section */}
          <section>
            <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-base font-semibold tracking-tight text-[#17211A]">
                  Reported issues
                </h2>
                <p className="mt-1 text-sm text-[#858D86]">
                  Browse and track issues reported in this organisation.
                </p>
              </div>

              <Link
                href={`/issues/new?organisationId=${orgId}`}
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-brand/90 active:scale-[0.98]"
              >
                <Plus size={16} />
                Report an issue
              </Link>
            </div>

            {/* Search and filters */}
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-sm">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9AA29A]"
                />

                <input
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search reported issues..."
                  className="h-10 w-full rounded-lg border border-[#E4EAE4] bg-white pl-9 pr-3 text-sm outline-none transition placeholder:text-[#A4ACA4] focus:border-brand focus:ring-2 focus:ring-brand/10"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {['All', 'Pending', 'In Progress', 'Resolved'].map(
                  (filter) => (
                    <button
                      key={filter}
                      onClick={() => setActiveFilter(filter)}
                      className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                        activeFilter === filter
                          ? 'bg-[#E9F1E9] text-brand'
                          : 'text-[#858D86] hover:bg-white hover:text-[#263329]'
                      }`}
                    >
                      {filter}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Issue list */}
            <div className="overflow-hidden rounded-xl border border-[#E8EDE8] bg-white">
              <div className="hidden grid-cols-[minmax(0,1fr)_130px_120px] gap-3 border-b border-[#EDF0ED] bg-[#FBFCFB] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[#A0A8A0] sm:grid">
                <span>Issue</span>
                <span>Status</span>
                <span className="text-right">Reported</span>
              </div>

              {filteredIssues.length > 0 ? (
                <div className="divide-y divide-[#EDF0ED]">
                  {filteredIssues.map((issue) => (
                    <div
                      key={issue.id}
                      className="group grid grid-cols-1 gap-3 px-5 py-4 transition hover:bg-[#FBFCFB] sm:grid-cols-[minmax(0,1fr)_130px_120px] sm:items-center"
                    >
                      <Link
                        href={`/issues/${issue.id}`}
                        className="min-w-0"
                      >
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
                          {issue.id}
                          <span className="mx-1.5">·</span>
                          {issue.category}
                          <span className="mx-1.5">·</span>
                          Reported by {issue.reportedBy}
                        </p>
                      </Link>

                      <div className="flex items-center justify-between sm:block">
                        {isAdmin ? (
                          <div className="relative inline-flex">
                            <select
                              value={issue.status}
                              onChange={(event) =>
                                updateIssueStatus(
                                  issue.id,
                                  event.target.value as IssueStatus
                                )
                              }
                              aria-label={`Update status for ${issue.title}`}
                              className="h-8 appearance-none rounded-full border-0 bg-[#F7F9F7] py-1 pl-2.5 pr-7 text-xs font-medium text-[#59645A] outline-none focus:ring-2 focus:ring-brand/20"
                            >
                              <option value="Pending">Pending</option>
                              <option value="In Progress">In Progress</option>
                              <option value="Resolved">Resolved</option>
                            </select>

                            <ChevronDown
                              size={13}
                              className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[#858D86]"
                            />
                          </div>
                        ) : (
                          <StatusBadge status={issue.status} />
                        )}
                      </div>

                      <p className="text-right text-xs text-[#929A92]">
                        {issue.date}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="px-5 py-12 text-center">
                  <Search
                    size={22}
                    className="mx-auto mb-3 text-[#A4ACA4]"
                  />

                  <p className="text-sm font-medium text-[#263329]">
                    No issues found
                  </p>

                  <p className="mt-1 text-xs text-[#929A92]">
                    Try changing your search or selected filter.
                  </p>
                </div>
              )}
            </div>

            <p className="mt-3 text-xs text-[#929A92]">
              Showing {filteredIssues.length} of {issues.length} issues
            </p>
          </section>

          {/* Footer */}
          <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#E8EDE8] pt-6 text-xs text-[#A0A8A0] sm:flex-row">
            <p>© 2026 Fixora. Better communities start with a report.</p>

            <Link
              href="/"
              className="transition hover:text-brand"
            >
              Fixora
            </Link>
          </footer>
        </main>
      </div>
    </div>
  );
}
