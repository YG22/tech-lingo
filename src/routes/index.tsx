import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, ClipboardCheck, Code2, Search, X } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { useLang } from "@/lib/i18n";
import { Input } from "@/components/ui/input";
import { findWordSets, searchWords } from "@/lib/word-search";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { q?: string } =>
    typeof search["q"] === "string" && search["q"] ? { q: search["q"] } : {},
  head: () => ({
    meta: [
      { title: "TechLingo – אנגלית טכנית, QA ותוכנה" },
      { name: "description", content: "חיפוש מילים באנגלית ובעברית, תרגול אנגלית טכנית ושאלות ותשובות ב-QA ובתוכנה." },
      { property: "og:title", content: "TechLingo – אנגלית טכנית, QA ותוכנה" },
      { property: "og:description", content: "חפשו מילים במאגר ותרגלו אנגלית טכנית ושאלות לראיונות עבודה." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Home,
});

function Home() {
  const { t, lang } = useLang();
  const { q = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const results = searchWords(q);
  const setQuery = (value: string) => {
    void navigate({ to: ".", search: value ? { q: value } : {}, replace: true, resetScroll: false });
  };
  const items = [
    {
      to: "/words",
      icon: BookOpen,
      he: "תרגול מילים באנגלית טכנית",
      en: "Tech English Vocabulary",
      desc_he: "630+ מילים ב-63 סטים מדורגים, עם השמעה, חידון ובדיקות איות",
      desc_en: "630+ words across 63 graded sets, with pronunciation, quiz and spelling drills",
    },
    {
      to: "/qa",
      icon: ClipboardCheck,
      he: "תרגול שאלות ותשובות ב-QA",
      en: "QA Questions & Answers",
      desc_he: "200+ שאלות נפוצות בראיונות QA, מסודרות לפי נושאים",
      desc_en: "200+ common QA interview questions organized by topic",
    },
    {
      to: "/software",
      icon: Code2,
      he: "תרגול שאלות ותשובות בתוכנה",
      en: "Software Questions & Answers",
      desc_he: "100+ שאלות בתוכנה, OOP, מסדי נתונים, רשתות ו-DevOps",
      desc_en: "100+ software questions on OOP, databases, networking and DevOps",
    },
  ];

  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-3xl px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            TechLingo
          </h1>
          <p className="mt-2 text-sm text-foreground/70 sm:text-base">
            {t(
              "תרגול מילים באנגלית טכנית, שאלות ב-QA ובתוכנה – הכל במקום אחד",
              "Practice tech English vocabulary, QA and software Q&A – all in one place",
            )}
          </p>
        </div>

        <section aria-label={t("חיפוש מילים", "Vocabulary search")} className="mb-6 rounded-2xl border-2 border-primary/30 bg-card p-5 shadow-sm">
          <label htmlFor="word-search" className="mb-3 flex items-center gap-2 font-display text-lg font-bold text-card-foreground">
            <Search className="size-5 text-primary" aria-hidden="true" />
            {t("חיפוש מילים במאגר", "Search the vocabulary")}
          </label>
          <div className="relative">
            <Input
              id="word-search"
              type="search"
              value={q}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("הקלד מילה…", "Enter a word…")}
              className={`h-12 rounded-xl bg-background text-start [&::-webkit-search-cancel-button]:appearance-none ${q ? lang === "he" ? "pl-12" : "pr-12" : ""}`}
              autoComplete="off"
              dir={q ? "auto" : lang === "he" ? "rtl" : "ltr"}
            />
            {q && (
              <button type="button" aria-label={t("נקה חיפוש", "Clear search")} onClick={() => setQuery("")} className={`absolute inset-y-0 grid w-12 place-items-center rounded-xl text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring ${lang === "he" ? "left-0" : "right-0"}`}>
                <X className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>
          <div role="status" className="mt-3 text-sm text-muted-foreground">
            {q.trim()
              ? results.length ? t(`נמצאו ${results.length} תוצאות`, `${results.length} results found`) : t("לא נמצאו מילים. נסה מילה אחרת או חלק ממילה.", "No words found. Try another word or part of a word.")
              : t("חפש באנגלית או בעברית בכל הסטים, גם לפי חלק ממילה.", "Search in English or Hebrew across all sets, including partial words.")}
          </div>
          {results.length > 0 && (
            <ul aria-label={t("תוצאות חיפוש", "Search results")} className="scrollbar-gold mt-3 max-h-80 space-y-2 overflow-y-auto">
              {results.map((word) => (
                <li key={`${word.en}|${word.he}`} className="rounded-xl border border-primary/20 bg-secondary/40 px-4 py-3">
                  <p dir="ltr" className="text-start font-semibold text-card-foreground">{word.en}</p>
                  <p dir="rtl" className="mt-1 text-start text-sm text-muted-foreground">{word.he}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {findWordSets(word).map(({ level, setId }) => (
                      <Link key={`${level}-${setId}`} to="/words/$level/$setId" params={{ level, setId: String(setId) }} className="rounded-lg border border-primary/40 px-3 py-2 text-sm font-medium text-foreground transition hover:bg-primary/15 focus-visible:outline-2 focus-visible:outline-ring">
                        {t(`פתח סט ${setId}`, `Open set ${setId}`)}
                      </Link>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="grid gap-4">
          {items.map((it) => (
            <Link
              key={it.to}
              to={it.to}
              className="group rounded-2xl border-2 border-primary/30 bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
            >
              <div className="flex items-center gap-4">
                <div className="grid size-14 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm transition group-hover:scale-105">
                  <it.icon className="size-7" />
                </div>
                <div className="flex-1">
                  <h2 className="font-display text-lg font-bold text-card-foreground">
                    {t(it.he, it.en)}
                  </h2>
                  <p className="mt-1 text-sm text-card-foreground/70">
                    {t(it.desc_he, it.desc_en)}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
