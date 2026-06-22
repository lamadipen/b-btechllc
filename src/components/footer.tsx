import Image from "next/image";
import Link from "next/link";
import { company } from "@/content/company";

const groups = [
  {
    title: "Staffing",
    links: [
      ["Staffing models", "/staffing-solutions#models"],
      ["Roles supported", "/staffing-solutions#roles"],
      ["Hire talent", "/contact?path=staffing"],
    ],
  },
  {
    title: "Development",
    links: [
      ["Services", "/software-development#services"],
      ["Delivery lifecycle", "/software-development#process"],
      ["Start a project", "/contact?path=project"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Industries", "/industries"],
      ["Careers", "/careers"],
      ["Contact", "/contact"],
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container py-16">
        <div className="grid gap-12 border-b border-white/15 pb-12 lg:grid-cols-[1.5fr_2fr]">
          <div>
            <Image
              src="/brand/logo-horizontal-white.svg"
              alt="B&BTech LLC"
              width={235}
              height={51}
              className="h-12 w-auto"
            />
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-300">
              {company.description}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {groups.map((group) => (
              <div key={group.title}>
                <h2 className="text-sm font-bold">{group.title}</h2>
                <ul className="mt-4 space-y-3 text-sm text-slate-300">
                  {group.links.map(([label, href]) => (
                    <li key={href}>
                      <Link className="hover:text-white" href={href}>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-5 pt-8 text-xs leading-6 text-slate-400 md:flex-row md:items-end md:justify-between">
          <div>
            <p>
              © {new Date().getFullYear()} B&amp;BTech LLC. All rights reserved.
            </p>
            <p className="max-w-2xl">
              B&amp;BTech LLC provides technology staffing and
              software-development services. Service availability varies
              according to client requirements and location.
            </p>
          </div>
          <div className="flex gap-5">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
