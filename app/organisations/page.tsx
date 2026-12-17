
'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Building2,
  Check,
  ChevronDown,
  Compass,
  FileText,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  Plus,
  Search,
  Settings,
  SlidersHorizontal,
  Star,
  UserRound,
  X,
  type LucideIcon,
} from 'lucide-react';

// -----------------------------------------------------------------------------
// Temporary data
// Replace with organisation data from your API.
// -----------------------------------------------------------------------------

type Organisation = {
  id: string;
  name: string;
  type: 'Educational' | 'Residential' | 'Hostel' | 'Other';
  location: string;
  distance: number;
  openIssues: number;
  initials: string;
  description: string;
};

const initialOrganisations: Organisation[] = [
  {
    id: 'org-1',
    name: 'BMS Institute of Technology',
    type: 'Educational',
    location: 'Avalahalli, Bengaluru',
    distance: 2.4,
    openIssues: 12,
    initials: 'BI',
    description: 'Educational institution',
  },
  {
    id: 'org-2',
    name: 'Greenwood Apartments',
    type: 'Residential',
    location: 'Yelahanka, Bengaluru',
    distance: 4.1,
    openIssues: 5,
    initials: 'GA',
    description: 'Residential community',
  },
  {
    id: 'org-3',
    name: 'North Campus Hostel',
    type: 'Hostel',
    location: 'Yelahanka, Bengaluru',
    distance: 3.2,
    openIssues: 8,
    initials: 'NC',
    description: 'Student accommodation',
  },
  {
    id: 'org-4',
    name: 'Prestige Lakeside',
    type: 'Residential',
    location: 'Whitefield, Bengaluru',
    distance: 12.8,
    openIssues: 3,
    initials: 'PL',
    description: 'Residential community',
  },
  {
    id: 'org-5',
    name: 'City Central College',
    type: 'Educational',
    location: 'Hebbal, Bengaluru',
    distance: 6.5,
    openIssues: 9,
    initials: 'CC',
    description: 'Educational institution',
  },
  {
    id: 'org-6',
    name: 'Sunrise Student Residence',
    type: 'Hostel',
    location: 'Jakkur, Bengaluru',
    distance: 5.3,
    openIssues: 4,
    initials: 'SR',
    description: 'Student accommodation',
  },
];

const currentUser = {
  name: 'Alex Morgan',
  email: 'alex@example.com',
  initials: 'AM',
};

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

const organisationTypes = [
  'Educational',
  'Residential',
  'Hostel',
  'Other',
] as const;

// -----------------------------------------------------------------------------
// Page
// -----------------------------------------------------------------------------

export default function OrganisationsPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);

  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [distance, setDistance] = useState('Any distance');
  const [sortBy, setSortBy] = useState('Nearest');

  const [favourites, setFavourites] = useState<string[]>([
    'org-1',
    'org-2',
  ]);

  const [organisations] = useState<Organisation[]>(
    initialOrganisations
  );

  const filteredOrganisations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    let result = organisations.filter((org) => {
      const matchesSearch =
        !query ||
        `${org.name} ${org.location} ${org.type}`
          .toLowerCase()
          .includes(query);

      const matchesType =
        selectedTypes.length === 0 ||
        selectedTypes.includes(org.type);

      const maxDistance =
        distance === 'Within 2 km'
          ? 2
          : distance === 'Within 5 km'
            ? 5
            : distance === 'Within 10 km'
              ? 10
              : Infinity;

      const matchesDistance = org.distance <= maxDistance;

      return matchesSearch && matchesType && matchesDistance;
    });

    if (sortBy === 'Nearest') {
      result = [...result].sort(
        (a, b) => a.distance - b.distance
      );
    } else if (sortBy === 'Most active') {
      result = [...result].sort(
        (a, b) => b.openIssues - a.openIssues
      );
    } else if (sortBy === 'Name') {
      result = [...result].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    return result;
  }, [organisations, searchQuery, selectedTypes, distance, sortBy]);

  function toggleType(type: string) {
    setSelectedTypes((current) =>
      current.includes(type)
        ? current.filter((item) => item !== type)
        : [...current, type]
    );
  }

  function toggleFavourite(id: string) {
    setFavourites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function clearFilters() {
    setSelectedTypes([]);
    setDistance('Any distance');
    setSortBy('Nearest');
  }

  const activeFilterCount =
    selectedTypes.length +
    (distance !== 'Any distance' ? 1 : 0);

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
            className="flex items-center gap-3 rounded-lg bg-[#F6F8F6] px-3 py-2.5 text-sm font-medium text-[#263329]"
          >
            <Compass size={18} strokeWidth={1.8} />
            Discover organisations
          </Link>
        </div>

        <div className="mt-auto p-4">
          <div className="mb-4 rounded-xl border border-[#E8EEE8] bg-[#F1F6F1] p-4">
            <div className="mb-2 flex items-center gap-2 text-brand">
              <Compass size={16} />
              <span className="text-xs font-semibold">
                Find your community
              </span>
            </div>

            <p className="text-xs leading-5 text-[#7C867D]">
              Discover organisations and help improve the places around you.
            </p>

            <Link
              href="/organisations/new"
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
            >
              Create an organisation <ArrowUpRight size={13} />
            </Link>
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
                Discover organisations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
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

        {/* Page content */}
        <main className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-10 lg:px-10">

          {/* Page heading */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
          >
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-brand" />
                <p className="text-xs font-medium tracking-wide text-[#7E897F]">
                  DISCOVER
                </p>
              </div>

              <h1 className="text-[28px] font-semibold tracking-tight text-[#17211A] sm:text-[34px]">
                Organisations
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-[#828C83]">
                Discover organisations around you and find the communities
                you want to be part of.
              </p>
            </div>

            <Link
              href="/organisations/new"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-brand px-5 text-sm font-semibold text-white shadow-sm shadow-[#25843E]/10 transition hover:bg-brand/90 active:scale-[0.98]"
            >
              <Plus size={17} />
              Create organisation
            </Link>
          </motion.section>

          {/* Search and filters */}
          <section className="mb-8">
            <div className="flex flex-col gap-3 sm:flex-row">

              {/* Search */}
              <div className="relative min-w-0 flex-1">
                <Search
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9AA29A]"
                />

                <input
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search organisations by name or location..."
                  className="h-11 w-full rounded-lg border border-[#E9EDE9] bg-white pl-10 pr-10 text-sm text-[#263329] outline-none transition placeholder:text-[#A4ACA4] focus:border-[#8EBB96] focus:ring-2 focus:ring-brand/10"
                />

                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9AA29A] hover:text-[#263329]"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              {/* Filter button */}
              <div className="relative shrink-0">
                <button
                  onClick={() => setFilterOpen((current) => !current)}
                  className={`flex h-11 w-full items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium transition sm:w-auto ${
                    filterOpen || activeFilterCount > 0
                      ? 'border-[#BFD9C3] bg-[#F1F6F1] text-brand'
                      : 'border-[#E9EDE9] bg-white text-[#59645A] hover:bg-[#FBFCFB]'
                  }`}
                >
                  <SlidersHorizontal size={16} />
                  Filters

                  {activeFilterCount > 0 && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1.5 text-[10px] font-semibold text-white">
                      {activeFilterCount}
                    </span>
                  )}

                  <ChevronDown
                    size={15}
                    className={`transition-transform ${
                      filterOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {filterOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-20"
                        onClick={() => setFilterOpen(false)}
                      />

                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-14 z-30 w-[300px] rounded-xl border border-[#E8EDE8] bg-white p-5 shadow-lg shadow-black/5"
                      >
                        <div className="mb-4 flex items-center justify-between">
                          <h3 className="text-sm font-semibold text-[#263329]">
                            Filters
                          </h3>

                          <button
                            onClick={() => setFilterOpen(false)}
                            className="rounded-md p-1 text-[#929A92] hover:bg-[#F6F8F6]"
                            aria-label="Close filters"
                          >
                            <X size={16} />
                          </button>
                        </div>

                        {/* Organisation type */}
                        <div className="mb-5">
                          <p className="mb-3 text-xs font-semibold text-[#59645A]">
                            Organisation type
                          </p>

                          <div className="space-y-3">
                            {organisationTypes.map((type) => (
                              <label
                                key={type}
                                className="flex cursor-pointer items-center gap-2.5 text-sm text-[#727B73]"
                              >
                                <input
                                  type="checkbox"
                                  checked={selectedTypes.includes(type)}
                                  onChange={() => toggleType(type)}
                                  className="h-4 w-4 rounded border-[#D8DED8] accent-brand"
                                />
                                {type}
                              </label>
                            ))}
                          </div>
                        </div>

                        <div className="mb-5 border-t border-[#EDF0ED] pt-4">
                          <label className="mb-2 block text-xs font-semibold text-[#59645A]">
                            Distance
                          </label>

                          <select
                            value={distance}
                            onChange={(event) =>
                              setDistance(event.target.value)
                            }
                            className="h-10 w-full rounded-lg border border-[#E9EDE9] bg-[#FAFBFA] px-3 text-sm text-[#59645A] outline-none focus:border-[#8EBB96]"
                          >
                            <option>Any distance</option>
                            <option>Within 2 km</option>
                            <option>Within 5 km</option>
                            <option>Within 10 km</option>
                          </select>
                        </div>

                        <div className="mb-5 border-t border-[#EDF0ED] pt-4">
                          <label className="mb-2 block text-xs font-semibold text-[#59645A]">
                            Sort by
                          </label>

                          <select
                            value={sortBy}
                            onChange={(event) =>
                              setSortBy(event.target.value)
                            }
                            className="h-10 w-full rounded-lg border border-[#E9EDE9] bg-[#FAFBFA] px-3 text-sm text-[#59645A] outline-none focus:border-[#8EBB96]"
                          >
                            <option>Nearest</option>
                            <option>Most active</option>
                            <option>Name</option>
                          </select>
                        </div>

                        <div className="flex items-center justify-between border-t border-[#EDF0ED] pt-4">
                          <button
                            onClick={clearFilters}
                            className="text-xs font-medium text-[#858D86] transition hover:text-[#263329]"
                          >
                            Clear all
                          </button>

                          <button
                            onClick={() => setFilterOpen(false)}
                            className="rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand/90"
                          >
                            Apply filters
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Quick type filters */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-medium text-[#929A92]">
                Browse:
              </span>

              <button
                onClick={() => setSelectedTypes([])}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  selectedTypes.length === 0
                    ? 'bg-[#EAF1EA] text-brand'
                    : 'text-[#727B73] hover:bg-[#EDF2ED]'
                }`}
              >
                All
              </button>

              {organisationTypes.map((type) => {
                const active = selectedTypes.includes(type);

                return (
                  <button
                    key={type}
                    onClick={() => toggleType(type)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'bg-[#EAF1EA] text-brand'
                        : 'text-[#727B73] hover:bg-[#EDF2ED]'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Organisation list */}
          <section>
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold tracking-tight text-[#17211A]">
                  Available organisations
                </h2>
                <p className="mt-1 text-xs text-[#929A92]">
                  Browse and explore organisations on Fixora.
                </p>
              </div>

              <span className="shrink-0 text-xs text-[#929A92]">
                {filteredOrganisations.length} results
              </span>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#E8EDE8] bg-white">

              {/* List header */}
              <div className="hidden grid-cols-[minmax(0,1fr)_150px_110px_40px] gap-4 border-b border-[#EDF0ED] bg-[#FBFCFB] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[#A0A8A0] md:grid">
                <span>Organisation</span>
                <span>Type</span>
                <span>Distance</span>
                <span />
              </div>

              {filteredOrganisations.length > 0 ? (
                <div className="divide-y divide-[#EDF0ED]">
                  {filteredOrganisations.map((org, index) => {
                    const isFavourite = favourites.includes(org.id);

                    return (
                      <motion.div
                        key={org.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: index * 0.04,
                          duration: 0.3,
                        }}
                        className="group grid grid-cols-1 gap-3 px-4 py-4 transition hover:bg-[#FBFCFB] sm:px-5 md:grid-cols-[minmax(0,1fr)_150px_110px_40px] md:items-center md:gap-4"
                      >
                        {/* Organisation information */}
                        <Link
                          href={`/organisations/${org.id}`}
                          className="flex min-w-0 items-center gap-3"
                        >
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F1F6F1] text-xs font-bold text-brand">
                            {org.initials}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <h3 className="truncate text-sm font-semibold text-[#263329] transition group-hover:text-brand">
                                {org.name}
                              </h3>

                              <ArrowUpRight
                                size={14}
                                className="hidden shrink-0 text-[#B1B9B1] transition group-hover:text-brand sm:block"
                              />
                            </div>

                            <p className="mt-1 flex items-center gap-1 truncate text-xs text-[#929A92]">
                              <MapPin size={12} className="shrink-0" />
                              {org.location}
                            </p>
                          </div>
                        </Link>

                        {/* Type */}
                        <div className="flex items-center justify-between md:block">
                          <span className="text-[11px] text-[#A0A8A0] md:hidden">
                            Type
                          </span>

                          <span className="inline-flex items-center rounded-md bg-[#F5F7F5] px-2.5 py-1 text-xs font-medium text-[#727B73]">
                            {org.type}
                          </span>
                        </div>

                        {/* Distance and open issues */}
                        <div className="flex items-center justify-between md:block">
                          <span className="text-[11px] text-[#A0A8A0] md:hidden">
                            Distance
                          </span>

                          <div>
                            <p className="text-xs font-medium text-[#59645A] md:text-left">
                              {org.distance.toFixed(1)} km
                            </p>
                            <p className="mt-1 hidden text-[10px] text-[#A0A8A0] md:block">
                              {org.openIssues} open issues
                            </p>
                          </div>
                        </div>

                        {/* Favourite */}
                        <div className="flex items-center justify-between md:justify-end">
                          <span className="text-[11px] text-[#A0A8A0] md:hidden">
                            Favourite
                          </span>

                          <button
                            onClick={() => toggleFavourite(org.id)}
                            title={
                              isFavourite
                                ? 'Remove from favourites'
                                : 'Add to favourites'
                            }
                            aria-label={
                              isFavourite
                                ? `Remove ${org.name} from favourites`
                                : `Add ${org.name} to favourites`
                            }
                            className={`rounded-lg p-2 transition ${
                              isFavourite
                                ? 'text-brand hover:bg-[#F1F6F1]'
                                : 'text-[#B1B9B1] hover:bg-[#F1F6F1] hover:text-brand'
                            }`}
                          >
                            <Star
                              size={17}
                              fill={isFavourite ? 'currentColor' : 'none'}
                              strokeWidth={1.8}
                            />
                          </button>
                        </div>

                        {/* Mobile open issues */}
                        <p className="text-xs text-[#929A92] md:hidden">
                          {org.openIssues} open issues
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center px-5 py-14 text-center">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1F6F1] text-brand">
                    <Search size={20} />
                  </div>

                  <h3 className="text-sm font-semibold text-[#263329]">
                    No organisations found
                  </h3>

                  <p className="mt-1 max-w-xs text-sm leading-6 text-[#858D86]">
                    Try changing your search or adjusting your filters.
                  </p>

                  <button
                    onClick={() => {
                      setSearchQuery('');
                      clearFilters();
                    }}
                    className="mt-4 text-sm font-semibold text-brand transition hover:text-brand/80"
                  >
                    Clear search and filters
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Create organisation prompt */}
          <section className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#E8EDE8] bg-white px-5 py-5 sm:flex-row sm:items-center sm:px-6">
            <div>
              <h3 className="text-sm font-semibold text-[#263329]">
                Can't find your organisation?
              </h3>
              <p className="mt-1 text-xs leading-5 text-[#929A92]">
                Create an organisation and start managing issues in your community.
              </p>
            </div>

            <Link
              href="/organisations/new"
              className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border border-[#E8EDE8] bg-white px-4 text-xs font-semibold text-[#263329] transition hover:border-[#BFD9C3] hover:bg-[#FBFCFB] hover:text-brand"
            >
              <Plus size={15} />
              Create organisation
            </Link>
          </section>

          {/* Footer */}
          <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#E8EDE8] pt-6 text-xs text-[#A0A8A0] sm:flex-row">
            <p>© 2026 Fixora. Better communities start with a report.</p>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 transition hover:text-brand"
            >
              Need help?
              <ArrowUpRight size={13} />
            </Link>
          </footer>
        </main>
      </div>
    </div>
  );
}
