export function HeroVisual() {
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[35rem]"
      aria-label="Connected talent and software delivery illustration"
      role="img"
    >
      <div className="absolute inset-[7%] rounded-[2.25rem] border border-blue-200 bg-white shadow-2xl shadow-blue-900/10">
        <div className="flex h-14 items-center gap-2 border-b px-5">
          <span className="size-2.5 rounded-full bg-teal-500" />
          <span className="size-2.5 rounded-full bg-blue-400" />
          <span className="size-2.5 rounded-full bg-slate-200" />
          <span className="ml-auto h-2 w-24 rounded-full bg-slate-100" />
        </div>
        <div className="grid h-[calc(100%-3.5rem)] grid-cols-[4.5rem_1fr] sm:grid-cols-[6rem_1fr]">
          <div className="border-r p-3">
            <div className="size-8 rounded-lg bg-navy" />
            <div className="mt-7 space-y-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-2 rounded-full bg-slate-100" />
              ))}
            </div>
          </div>
          <div className="p-5 sm:p-7">
            <div className="h-3 w-2/3 rounded-full bg-navy" />
            <div className="mt-3 h-2 w-1/2 rounded-full bg-slate-200" />
            <div className="mt-7 grid grid-cols-2 gap-3">
              <div className="h-24 rounded-xl bg-blue-50 p-3">
                <div className="size-7 rounded-full bg-brand-blue" />
                <div className="mt-4 h-2 rounded-full bg-blue-100" />
              </div>
              <div className="h-24 rounded-xl bg-teal-50 p-3">
                <div className="size-7 rounded-full bg-brand-teal" />
                <div className="mt-4 h-2 rounded-full bg-teal-100" />
              </div>
            </div>
            <div className="mt-4 h-24 rounded-xl border border-dashed border-blue-200 p-4">
              <div className="flex items-center gap-3">
                <span className="size-8 rounded-full bg-navy" />
                <span className="h-2 flex-1 rounded-full bg-slate-100" />
                <span className="size-3 rounded-full bg-brand-teal" />
              </div>
              <div className="mt-4 flex items-center gap-3">
                <span className="size-8 rounded-full bg-brand-blue" />
                <span className="h-2 flex-1 rounded-full bg-slate-100" />
                <span className="size-3 rounded-full bg-brand-teal" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute left-0 top-[22%] rounded-2xl bg-navy p-4 text-white shadow-xl">
        <span className="block text-xs text-slate-300">Talent match</span>
        <span className="mt-1 block text-sm font-bold">Skills + context</span>
      </div>
      <div className="absolute bottom-[10%] right-0 rounded-2xl bg-brand-blue p-4 text-white shadow-xl">
        <span className="block text-xs text-blue-100">Delivery</span>
        <span className="mt-1 block text-sm font-bold">
          Plan → Build → Scale
        </span>
      </div>
    </div>
  );
}
