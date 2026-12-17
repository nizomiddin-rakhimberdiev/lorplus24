import { Moon, Send } from "lucide-react";
import { botUrl } from "@/config/clinic";
import type { LeadDefaults } from "@/components/lead/LeadForm";
import { LeadForm } from "@/components/lead/LeadForm";
import { CallButton } from "@/components/lead/ActionButtons";
import { buttonClass } from "@/components/ui/Button";

/** Night-sky band with the lead form — used at the bottom of most pages. */
export function FormSection({
  id,
  title,
  text,
  defaults,
  labels,
  pageKey,
}: {
  id: string;
  title: string;
  text: string;
  defaults?: LeadDefaults;
  labels: { call: string; telegram: string; night: string };
  pageKey: string;
}) {
  return (
    <section className="night-sky section text-white" aria-labelledby={`${id}-title`}>
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_minmax(0,32rem)]">
        <div>
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-brand-300">
            <Moon aria-hidden className="size-4" /> {labels.night}
          </p>
          <h2 id={`${id}-title`} className="h2 mt-3 text-white">
            {title}
          </h2>
          <p className="mt-3 max-w-lg text-night-muted">{text}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <CallButton variant="onDark" size="lg">
              {labels.call}
            </CallButton>
            <a
              href={botUrl(pageKey)}
              target="_blank"
              rel="noopener noreferrer"
              data-event="telegram_click"
              className={buttonClass("outlineOnDark", "lg")}
            >
              <Send aria-hidden className="size-[1.1em]" />
              {labels.telegram}
            </a>
          </div>
        </div>
        <div className="rounded-[var(--radius-card)] bg-white p-5 text-ink shadow-[var(--shadow-pop)] sm:p-7">
          <LeadForm idPrefix={id} defaults={defaults} />
        </div>
      </div>
    </section>
  );
}
