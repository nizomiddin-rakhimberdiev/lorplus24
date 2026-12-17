import Image from "next/image";
import type { Doctor } from "@/content/types";
import { ToConfirm } from "@/components/ToConfirm";
import { BookButton } from "@/components/lead/ActionButtons";

export function DoctorCard({
  doctor,
  bookLabel,
  headingLevel = 3,
  compact = false,
}: {
  doctor: Doctor;
  bookLabel: string;
  headingLevel?: 2 | 3;
  compact?: boolean;
}) {
  const H = headingLevel === 2 ? "h2" : "h3";
  if (compact) {
    return (
      <article className="flex h-full items-center gap-4 rounded-[var(--radius-card)] border border-line bg-white p-4">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-full border border-line bg-white">
          <Image src={doctor.photo} alt={doctor.name} fill sizes="80px" className="object-cover object-top" />
        </div>
        <div className="min-w-0">
          <H className="text-base font-semibold tracking-normal">{doctor.name}</H>
          <p className="mt-0.5 text-[0.875rem] text-ink-muted">
            {doctor.category}
            {doctor.tbc ? (
              <>
                {" "}
                <ToConfirm note={doctor.tbc} />
              </>
            ) : null}
            {doctor.degree ? `, ${doctor.degree.toLowerCase()}` : ""}
          </p>
        </div>
      </article>
    );
  }
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white">
      <div className="relative aspect-[4/4.2] border-b border-line bg-white">
        <Image
          src={doctor.photo}
          alt={doctor.name}
          fill
          sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 90vw"
          className="object-contain object-bottom"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <H className="text-[1.0625rem] font-semibold tracking-normal">{doctor.name}</H>
        <p className="mt-1 text-[0.9375rem] text-ink-muted">
          {doctor.category}
          {doctor.tbc ? (
            <>
              {" "}
              <ToConfirm note={doctor.tbc} />
            </>
          ) : null}
        </p>
        {doctor.degree ? <p className="text-[0.9375rem] text-ink-muted">{doctor.degree}</p> : null}
        <BookButton variant="secondary" size="sm" className="mt-4 w-full">
          {bookLabel}
        </BookButton>
      </div>
    </article>
  );
}
