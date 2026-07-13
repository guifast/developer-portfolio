import type { Locale } from "@/i18n/config";
import { translate } from "@/i18n/translations";

export function ProjectStatus({
  status,
  locale = "en",
}: {
  status: string;
  locale?: Locale;
}) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs font-semibold text-success">
      <span
        className="h-1.5 w-1.5 rounded-full bg-success"
        aria-hidden="true"
      />
      {translate(locale, status)}
    </span>
  );
}
