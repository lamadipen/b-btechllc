"use client";
import { useMemo, useState } from "react";
import { MapPin, Search } from "lucide-react";
import Link from "next/link";
import type { Job } from "@/content/jobs";

export function CareersBrowser({ jobs }: { jobs: Job[] }) {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const filtered = useMemo(
    () =>
      jobs.filter(
        (j) =>
          (!query ||
            `${j.title} ${j.summary}`
              .toLowerCase()
              .includes(query.toLowerCase())) &&
          (!department || j.department === department) &&
          (!location || j.location === location) &&
          (!type || j.type === type),
      ),
    [query, department, location, type, jobs],
  );
  const unique = (key: keyof Job) =>
    Array.from(new Set(jobs.map((j) => String(j[key]))));
  return (
    <div>
      <div className="card grid gap-4 p-5 md:grid-cols-4">
        <label className="relative md:col-span-1">
          <span className="mb-2 block text-xs font-bold text-navy">
            Search jobs
          </span>
          <Search className="absolute bottom-3 left-3 size-4 text-muted" />
          <input
            aria-label="Search jobs"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="min-h-11 w-full rounded-xl border pl-10 pr-3"
            placeholder="Role or skill"
          />
        </label>
        <Filter
          label="Department"
          value={department}
          set={setDepartment}
          options={unique("department")}
        />
        <Filter
          label="Location"
          value={location}
          set={setLocation}
          options={unique("location")}
        />
        <Filter
          label="Employment type"
          value={type}
          set={setType}
          options={unique("type")}
        />
      </div>
      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {filtered.length} demo {filtered.length === 1 ? "role" : "roles"} shown
      </p>
      <div className="mt-5 grid gap-4">
        {filtered.map((job) => (
          <article className="card lift p-6" key={job.slug}>
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
                  Demo job — replace before launch
                </span>
                <h2 className="mt-4 text-2xl font-bold text-navy">
                  <Link href={`/careers/${job.slug}`}>{job.title}</Link>
                </h2>
                <div className="mt-3 flex flex-wrap gap-3 text-sm text-muted">
                  <span>{job.department}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="size-4" />
                    {job.location}
                  </span>
                  <span>•</span>
                  <span>{job.type}</span>
                  <span className="rounded-full bg-teal-50 px-2 font-bold text-brand-teal">
                    {job.arrangement}
                  </span>
                </div>
              </div>
              <Link
                href={`/careers/${job.slug}`}
                className="font-bold text-brand-blue"
              >
                View role →
              </Link>
            </div>
          </article>
        ))}
        {filtered.length === 0 && (
          <div className="rounded-2xl border border-dashed p-10 text-center">
            <h2 className="text-xl font-bold text-navy">
              No matching demo roles
            </h2>
            <p className="mt-2 text-sm text-muted">
              Try a broader search or join the talent network below.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
function Filter({
  label,
  value,
  set,
  options,
}: {
  label: string;
  value: string;
  set: (value: string) => void;
  options: string[];
}) {
  return (
    <label>
      <span className="mb-2 block text-xs font-bold text-navy">{label}</span>
      <select
        value={value}
        onChange={(e) => set(e.target.value)}
        className="min-h-11 w-full rounded-xl border bg-white px-3"
      >
        <option value="">All</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
