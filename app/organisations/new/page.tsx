
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Building2,
  LayoutDashboard,
  FileText,
  UserRound,
  Settings,
  Compass,
  Bell,
  Menu,
  X,
  LogOut,
  MapPin,
  ChevronDown,
  Plus,
} from 'lucide-react';

const navigation = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'My Issues', href: '/issues', icon: FileText },
  { label: 'Organisations', href: '/organisations', icon: Building2 },
  { label: 'Profile', href: '/profile', icon: UserRound },
  { label: 'Settings', href: '/settings', icon: Settings },
];

const currentUser = {
  name: 'Alex Morgan',
  email: 'alex@example.com',
  initials: 'AM',
};

const organisationTypes = [
  'Educational',
  'Residential',
  'Hostel',
  'Other',
];

function FormLabel({
  children,
  required = false,
}: {
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label className="mb-2 block text-sm font-medium text-[#263329]">
      {children}
      {required && <span className="ml-1 text-brand">*</span>}
    </label>
  );
}

const inputStyles =
  'h-11 w-full rounded-lg border border-[#E4EAE4] bg-white px-3.5 text-sm text-[#263329] outline-none transition placeholder:text-[#A4ACA4] hover:border-[#D5DED5] focus:border-brand focus:ring-2 focus:ring-brand/10';

export default function NewOrganisationPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    type: '',
    description: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // TODO: Connect to the organisation creation API.
    // The API should create the organisation and assign
    // the authenticated user as its administrator.
  }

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
                Build your community
              </span>
            </div>

            <p className="text-xs leading-5 text-[#7C867D]">
              Create an organisation and help make your community better.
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
                Create an organisation
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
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
          {/* Page heading */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-9"
          >
            <Link
              href="/organisations"
              className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[#858D86] transition hover:text-brand"
            >
              <ArrowLeft size={16} />
              Back to organisations
            </Link>

            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F1F6F1] text-brand">
                <Building2 size={21} strokeWidth={1.8} />
              </div>

              <div>
                <h1 className="text-[28px] font-semibold tracking-tight text-[#17211A] sm:text-[34px]">
                  Create an organisation
                </h1>

                <p className="mt-2 max-w-xl text-sm leading-6 text-[#828C83]">
                  Set up an organisation to start managing and resolving
                  issues in your community.
                </p>
              </div>
            </div>
          </motion.section>

          {/* Form */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.4 }}
            className="max-w-3xl"
          >
            <form onSubmit={handleSubmit}>
              {/* Organisation details */}
              <section className="border-b border-[#E5EAE5] pb-8">
                <div className="mb-6">
                  <h2 className="text-base font-semibold tracking-tight text-[#263329]">
                    Organisation details
                  </h2>
                  <p className="mt-1 text-sm text-[#929A92]">
                    Basic information about your organisation.
                  </p>
                </div>

                <div className="space-y-5">
                  <div>
                    <FormLabel required>Organisation name</FormLabel>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. BMS Institute of Technology"
                      className={inputStyles}
                      required
                      maxLength={100}
                    />
                  </div>

                  <div>
                    <FormLabel required>Organisation type</FormLabel>
                    <div className="relative">
                      <select
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        className={`${inputStyles} appearance-none pr-10 ${
                          !formData.type ? 'text-[#A4ACA4]' : ''
                        }`}
                        required
                      >
                        <option value="" disabled>
                          Select organisation type
                        </option>

                        {organisationTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>

                      <ChevronDown
                        size={16}
                        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#929A92]"
                      />
                    </div>
                  </div>

                  <div>
                    <FormLabel>Description</FormLabel>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Briefly describe your organisation..."
                      rows={3}
                      maxLength={500}
                      className="w-full resize-none rounded-lg border border-[#E4EAE4] bg-white px-3.5 py-3 text-sm text-[#263329] outline-none transition placeholder:text-[#A4ACA4] hover:border-[#D5DED5] focus:border-brand focus:ring-2 focus:ring-brand/10"
                    />

                    <p className="mt-1.5 text-right text-xs text-[#A0A8A0]">
                      {formData.description.length}/500
                    </p>
                  </div>
                </div>
              </section>

              {/* Location */}
              <section className="py-8">
                <div className="mb-6">
                  <h2 className="text-base font-semibold tracking-tight text-[#263329]">
                    Location
                  </h2>
                  <p className="mt-1 text-sm text-[#929A92]">
                    Where is this organisation located?
                  </p>
                </div>

                <div className="space-y-5">
                  <div>
                    <FormLabel required>Street address</FormLabel>
                    <div className="relative">
                      <MapPin
                        size={16}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9AA29A]"
                      />

                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Enter street address"
                        className={`${inputStyles} pl-10`}
                        required
                        maxLength={200}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <FormLabel required>City</FormLabel>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="Enter city"
                        className={inputStyles}
                        required
                      />
                    </div>

                    <div>
                      <FormLabel required>State</FormLabel>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        placeholder="Enter state"
                        className={inputStyles}
                        required
                      />
                    </div>
                  </div>

                  <div className="sm:max-w-[calc(50%-10px)]">
                    <FormLabel required>PIN code</FormLabel>
                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={(event) => {
                        const value = event.target.value
                          .replace(/\D/g, '')
                          .slice(0, 6);

                        setFormData((current) => ({
                          ...current,
                          pincode: value,
                        }));
                      }}
                      placeholder="6-digit PIN code"
                      className={inputStyles}
                      inputMode="numeric"
                      pattern="[0-9]{6}"
                      maxLength={6}
                      required
                    />
                  </div>
                </div>
              </section>

              {/* Administrator information */}
              <div className="mb-7 flex items-start gap-3 rounded-lg border border-[#E5EAE5] bg-[#FBFCFB] p-4">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F1F6F1] text-brand">
                  <Building2 size={16} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#263329]">
                    You'll be the administrator
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#858D86]">
                    You'll automatically become the administrator of this
                    organisation and can start managing reported issues.
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 border-t border-[#E8EDE8] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <Link
                  href="/organisations"
                  className="inline-flex h-11 items-center justify-center rounded-lg px-4 text-sm font-medium text-[#727B73] transition hover:bg-[#F1F4F1] hover:text-[#263329]"
                >
                  Cancel
                </Link>

                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-brand px-5 text-sm font-semibold text-white shadow-sm shadow-[#25843E]/10 transition hover:bg-brand/90 active:scale-[0.98]"
                >
                  <Plus size={17} />
                  Create organisation
                </button>
              </div>
            </form>
          </motion.section>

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
