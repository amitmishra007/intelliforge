import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="group flex items-center gap-3 select-none"
      aria-label="IntelliForge Home"
    >
      {/* Logo Mark */}
      <div
        className="
          relative
          flex
          h-11
          w-11
          items-center
          justify-center
          overflow-hidden
          rounded-2xl
          border
          border-border
          bg-card
          transition-default
          group-hover:border-primary/25
          group-hover:-translate-y-0.5
        "
      >
        {/* Accent Glow */}
        <div
          className="
            absolute
            inset-0
            bg-linear-to-br
            from-primary-soft
            to-transparent
            opacity-0
            transition-default
            group-hover:opacity-100
          "
        />

        {/* Temporary IF */}
        <span
          className="
            relative
            text-sm
            font-bold
            tracking-tight
            text-primary
          "
        >
          IF
        </span>
      </div>

      {/* Text */}
      <div className="leading-tight">
        <h1
          className="
            text-[1.05rem]
            font-semibold
            tracking-[-0.03em]
            text-foreground
            transition-default
          "
        >
          IntelliForge
        </h1>

        <p
          className="
            text-[12px]
            text-muted
          "
        >
          Powered by Vishweshwar Industries
        </p>
      </div>
    </Link>
  );
}
