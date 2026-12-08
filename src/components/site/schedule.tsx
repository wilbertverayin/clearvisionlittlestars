import { ArrowUpRight } from "lucide-react";
import { contact, phoneHref, schedule, type ClinicDay } from "@/content/clinic";
import { cn } from "@/lib/utils";
import { EyeMark, StarMark } from "./brand";

// Weekday headers carry the LITTLE STARS letter colours as an underline (text stays ink for contrast).
const weekdays = [
  { short: "S", long: "Sunday", bar: "border-ls-periwinkle" },
  { short: "M", long: "Monday", bar: "border-ls-blue" },
  { short: "T", long: "Tuesday", bar: "border-ls-teal" },
  { short: "W", long: "Wednesday", bar: "border-ls-pink" },
  { short: "T", long: "Thursday", bar: "border-ls-yellow" },
  { short: "F", long: "Friday", bar: "border-ls-red" },
  { short: "S", long: "Saturday", bar: "border-ls-green" },
];

const monthName = (year: number, month: number) =>
  new Date(Date.UTC(year, month - 1, 1)).toLocaleString("en-PH", { month: "long", timeZone: "UTC" });

function Chip({ kind, iconOnly = false }: { kind: "eye" | "pedia"; iconOnly?: boolean }) {
  const eye = kind === "eye";
  const Icon = eye ? EyeMark : StarMark;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-1 py-1 text-[0.8rem] font-semibold leading-none text-navy",
        !iconOnly && "sm:px-2.5",
        eye ? "border-sky bg-paper-2" : "border-sun-2 bg-paper-3",
      )}
    >
      <Icon className="h-4 w-4 shrink-0" />
      <span className={iconOnly ? "sr-only" : "sr-only lg:not-sr-only lg:whitespace-nowrap"}>{eye ? "Eye Clinic" : "Pediatrics"}</span>
    </span>
  );
}

function DayBody({ day }: { day: ClinicDay | undefined }) {
  if (day === undefined) return <span className="sr-only">Closed</span>;
  if (typeof day === "object") {
    return (
      <span className="mt-1.5 block">
        <span className="hidden text-[0.8rem] font-semibold leading-tight text-ink sm:block">{day.holiday}</span>
        <span className="sr-only">{day.holiday}, </span>
        <span className="block text-[0.7rem] font-medium uppercase tracking-[0.06em] text-ink-2 max-sm:sr-only">No clinic</span>
        <span className="sr-only sm:hidden">no clinic</span>
      </span>
    );
  }
  if (day === "closed") {
    return (
      <span className="mt-1.5 block text-[0.7rem] font-medium uppercase tracking-[0.06em] text-ink-2 max-sm:sr-only">
        No clinic
      </span>
    );
  }
  return (
    <span className="mt-1.5 flex flex-wrap gap-1">
      {(day === "both" || day === "eye") && <Chip kind="eye" />}
      {(day === "both" || day === "pedia") && <Chip kind="pedia" />}
    </span>
  );
}

// Marks today's date and, once the month is over, shows the "see Facebook" notice. Runs once, no dependencies.
const todayScript = `(function(){var d=new Date(),k=d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
var c=document.querySelector('[data-date="'+k+'"]');if(c)c.setAttribute("aria-current","date");
var s=document.getElementById("schedule-stale");if(s&&(d.getFullYear()*12+d.getMonth())>(${schedule.year}*12+${schedule.month - 1}))s.hidden=false;})();`;

export function Schedule() {
  const { year, month, days } = schedule;
  const name = `${monthName(year, month)} ${year}`;
  const lead = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const count = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells: (number | null)[] = [...Array(lead).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  const weeks = Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
  const holidays = Object.entries(days).filter((e): e is [string, { holiday: string }] => typeof e[1] === "object");

  return (
    <section id="schedule" aria-labelledby="schedule-title" className="bg-paper-2 py-20 md:py-28">
      <div className="container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <h2 id="schedule-title" className="font-serif text-[clamp(2rem,4.6vw,3.3rem)] font-bold leading-[1.1] text-ink">
              Clinic schedule
            </h2>
            <p className="mt-4 max-w-[46ch] text-lg text-ink-2">
              Clinic hours are {contact.hours}. Call{" "}
              <a href={phoneHref} className="whitespace-nowrap font-semibold text-navy underline-offset-4 hover:underline">
                {contact.phoneDisplay}
              </a>{" "}
              for an appointment.
            </p>
          </div>
          <p className="self-start rounded-full border-2 border-dashed border-sky bg-white px-6 py-2.5 font-body text-xl font-bold tracking-[0.02em] text-navy md:self-auto">
            {name}
          </p>
        </div>

        <ul aria-label="Legend" className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink">
          <li className="flex items-center gap-2">
            <Chip kind="eye" iconOnly />
            <span>Eye Clinic, Dr. Orain</span>
          </li>
          <li className="flex items-center gap-2">
            <Chip kind="pedia" iconOnly />
            <span>Pediatrics, Dr. Santos-Orain</span>
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="h-5 w-5 rounded-md border border-rule bg-paper-2" />
            <span>No clinic</span>
          </li>
        </ul>

        <div className="mt-6 overflow-hidden rounded-card border border-rule bg-white">
          <table className="w-full table-fixed border-collapse">
            <caption className="sr-only">Doctors&apos; clinic days, {name}</caption>
            <thead>
              <tr>
                {weekdays.map((d) => (
                  <th
                    key={d.long}
                    scope="col"
                    abbr={d.long}
                    className={cn("border-b-4 px-1 py-3 text-center text-sm font-bold text-ink sm:px-3 sm:text-left", d.bar)}
                  >
                    <span aria-hidden="true" className="sm:hidden">{d.short}</span>
                    <span className="max-sm:sr-only">{d.long.slice(0, 3)}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weeks.map((week, w) => (
                <tr key={w}>
                  {week.map((date, i) => {
                    if (date === null) return <td key={i} className="border-r border-t border-rule bg-paper last:border-r-0" />;
                    const day = days[date];
                    const open = day === "both" || day === "eye" || day === "pedia";
                    return (
                      <td
                        key={i}
                        data-date={`${year}-${month}-${date}`}
                        className={cn(
                          "group h-[4.2rem] border-r border-t border-rule p-1 align-top last:border-r-0 sm:h-[6.4rem] sm:p-2.5",
                          open ? "bg-white" : "bg-paper-2",
                          typeof day === "object" && "bg-paper-3",
                        )}
                      >
                        <span
                          className={cn(
                            "inline-flex h-7 min-w-7 items-center justify-center rounded-full px-1 text-[0.95rem] font-bold group-aria-[current=date]:bg-navy group-aria-[current=date]:text-white",
                            open ? "text-ink" : "text-ink-2",
                          )}
                        >
                          {date}
                        </span>
                        <span className="sr-only group-aria-[current=date]:not-sr-only group-aria-[current=date]:ml-1 group-aria-[current=date]:text-[0.65rem] group-aria-[current=date]:font-bold group-aria-[current=date]:uppercase group-aria-[current=date]:text-navy max-sm:group-aria-[current=date]:sr-only">
                          Today
                        </span>
                        <DayBody day={day} />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {holidays.length > 0 && (
          <p className="mt-4 text-sm text-ink-2 sm:hidden">
            Holidays, no clinic:{" "}
            {holidays.map(([d, h]) => `${monthName(year, month).slice(0, 3)} ${d} ${h.holiday}`).join(" · ")}
          </p>
        )}

        <p id="schedule-stale" hidden className="mt-6 rounded-2xl bg-navy px-5 py-4 font-semibold text-paper">
          This is last month&apos;s schedule. The newest one is on our Facebook page.
        </p>

        <p className="mt-6 text-sm text-ink-2">
          The schedule changes every month; the latest is always on our{" "}
          <a href={contact.facebookUrl} className="inline-flex items-center gap-1 font-semibold text-navy underline-offset-4 hover:underline">
            Facebook page
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </p>
        <script dangerouslySetInnerHTML={{ __html: todayScript }} />
      </div>
    </section>
  );
}
