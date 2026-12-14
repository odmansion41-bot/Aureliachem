export default function Loading() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-gradient-to-br from-white via-[#f3f9ff] to-[#e7f4fd] px-4">
      <div className="flex flex-col items-center gap-4">
        <div className="relative flex h-14 w-14 items-center justify-center">
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-sky-100 border-t-[#0057d9]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-mark.png"
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 object-contain"
          />
        </div>
        <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
          Loading...
        </p>
      </div>
    </div>
  );
}
