import Image from "next/image";
import {
  CVState,
  Experience,
  Education,
  Skill,
  Language,
  Project,
} from "@/store/cvStore";

type Props = { data: CVState["data"] };

export default function ClassicCV({ data }: Props) {
  const p = data.personalInfo;

  const isNonEmpty = (value?: string) => Boolean(value && value.trim().length > 0);

  const experiences = (data.experiences ?? []).filter(
    (exp: Experience) =>
      isNonEmpty(exp.position) ||
      isNonEmpty(exp.company) ||
      isNonEmpty(exp.startDate) ||
      isNonEmpty(exp.endDate),
  );
  const projects = (data.projects ?? []).filter(
    (proj: Project) =>
      isNonEmpty(proj.name) ||
      isNonEmpty(proj.description) ||
      isNonEmpty(proj.link) ||
      isNonEmpty(proj.startDate) ||
      isNonEmpty(proj.endDate),
  );
  const education = (data.education ?? []).filter(
    (edu: Education) =>
      isNonEmpty(edu.school) ||
      isNonEmpty(edu.degree) ||
      isNonEmpty(edu.startDate) ||
      isNonEmpty(edu.endDate),
  );
  const skills = (data.skills ?? []).filter(
    (skill: Skill) => isNonEmpty(skill.name),
  );
  const languages = (data.languages ?? []).filter(
    (lang: Language) => isNonEmpty(lang.language),
  );

  const hasSummary = isNonEmpty(p.summary);
  const hasExperiences = experiences.length > 0;
  const hasProjects = projects.length > 0;
  const hasEducation = education.length > 0;
  const hasSkills = skills.length > 0;
  const hasLanguages = languages.length > 0;

  return (
    <div className="w-full h-full flex flex-col bg-white text-slate-900">
      <header className="border-b border-primary/25 pb-4 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          {p.photo ? (
            <Image
              src={p.photo}
              alt={p.fullName || "Zdjęcie"}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover shrink-0"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div
              aria-hidden="true"
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-primary/20 bg-primary/10 print:hidden"
            />
          )}

          <div className="flex-1">
            <h1 className="text-xl sm:text-2xl font-bold font-serif tracking-tight">
              {p.fullName ? (
                p.fullName
              ) : (
                <span>Twoje imię i nazwisko</span>
              )}
            </h1>
            <p className="text-base sm:text-lg font-semibold text-slate-700 mt-1">
              {p.title ? (
                p.title
              ) : (
                <span>Twoje stanowisko</span>
              )}
            </p>

            <div className="mt-3 text-xs sm:text-sm text-slate-600 space-y-1">
              {p.email && (
                <div className="flex items-center gap-2">
                  <span className="font-semibold">Email:</span>
                  <span className="break-all">{p.email}</span>
                </div>
              )}
              {p.phone && (
                <div className="flex items-center gap-2">
                  <span className="font-semibold">Telefon:</span>
                  <span>{p.phone}</span>
                </div>
              )}
              {p.address && (
                <div className="flex items-center gap-2">
                  <span className="font-semibold">Adres:</span>
                  <span>{p.address}</span>
                </div>
              )}
              {p.linkedin && (
                <div className="flex items-center gap-2">
                  <span className="font-semibold">LinkedIn:</span>
                  <span className="break-all">{p.linkedin}</span>
                </div>
              )}

              {!p.email && !p.phone && !p.address && !p.linkedin && (
                <p className="text-slate-400 italic print:hidden">
                  Dodaj dane kontaktowe (email, telefon, adres lub LinkedIn).
                </p>
              )}
            </div>
          </div>
        </div>
      </header>

      <section className={`mb-6 ${hasSummary ? "" : "print:hidden"}`}>
        <h2 className="text-base sm:text-lg font-bold font-serif text-slate-900 border-b border-primary/20 pb-1 mb-3">
          Podsumowanie zawodowe
        </h2>
        {p.summary ? (
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {p.summary}
          </p>
        ) : (
          <p className="text-xs sm:text-sm text-slate-400 italic print:hidden leading-relaxed">
            Dodaj 2–3 zdania o sobie — co robisz i w czym jesteś dobry/a.
          </p>
        )}
      </section>

      <section className={`mb-6 ${hasExperiences ? "" : "print:hidden"}`}>
        <h2 className="text-base sm:text-lg font-bold font-serif text-slate-900 border-b border-primary/20 pb-1 mb-3">
          Doświadczenie zawodowe
        </h2>
        {hasExperiences ? (
          <div className="space-y-4">
            {experiences.map((exp: Experience) => (
              <article
                key={exp.id}
                className="text-xs sm:text-sm pl-3 border-l-2 border-primary/25"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <h3 className="font-bold text-slate-900">
                    {exp.position ? (
                      exp.position
                    ) : (
                      <span className="print:hidden">Stanowisko</span>
                    )}
                  </h3>
                  {(exp.startDate || exp.endDate) && (
                    <span className="text-slate-600 text-xs font-medium">
                      {exp.startDate} {exp.endDate ? `- ${exp.endDate}` : "- Obecnie"}
                    </span>
                  )}
                </div>
                <p className="font-semibold text-slate-700 mt-1">
                  {exp.company ? (
                    exp.company
                  ) : (
                    <span className="print:hidden">Firma</span>
                  )}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <p className="text-xs sm:text-sm text-slate-400 italic print:hidden">
            Dodaj przynajmniej jedno doświadczenie.
          </p>
        )}
      </section>

      <section className={`mb-6 ${hasProjects ? "" : "print:hidden"}`}>
        <h2 className="text-base sm:text-lg font-bold font-serif text-slate-900 border-b border-primary/20 pb-1 mb-3">
          Projekty
        </h2>
        {hasProjects ? (
          <div className="space-y-4">
            {projects.map((proj: Project) => (
              <article
                key={proj.id}
                className="text-xs sm:text-sm pl-3 border-l-2 border-primary/25"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <h3 className="font-bold text-slate-900">
                    {proj.name ? (
                      proj.name
                    ) : (
                      <span className="print:hidden">Nazwa projektu</span>
                    )}
                  </h3>
                  {(proj.startDate || proj.endDate) && (
                    <span className="text-slate-600 text-xs font-medium">
                      {proj.startDate} {proj.endDate ? `- ${proj.endDate}` : "- Obecnie"}
                    </span>
                  )}
                </div>

                {proj.description ? (
                  <p className="text-slate-700 mt-1 leading-relaxed">{proj.description}</p>
                ) : (
                  <p className="text-slate-700 mt-1 leading-relaxed">
                    <span className="print:hidden">Opis projektu</span>
                  </p>
                )}

                {proj.link ? (
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-600 underline mt-1 block break-all"
                  >
                    {proj.link}
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        ) : (
          <p className="text-xs sm:text-sm text-slate-400 italic print:hidden">
            Dodaj przynajmniej jeden projekt.
          </p>
        )}
      </section>

      <section className={`mb-6 ${hasEducation ? "" : "print:hidden"}`}>
        <h2 className="text-base sm:text-lg font-bold font-serif text-slate-900 border-b border-primary/20 pb-1 mb-3">
          Wykształcenie
        </h2>
        {hasEducation ? (
          <div className="space-y-3">
            {education.map((edu: Education) => (
              <article
                key={edu.id}
                className="text-xs sm:text-sm pl-3 border-l-2 border-primary/15"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <h3 className="font-bold text-slate-900">
                    {edu.degree ? (
                      edu.degree
                    ) : (
                      <span className="print:hidden">Kierunek/stopień</span>
                    )}
                  </h3>
                  {(edu.startDate || edu.endDate) && (
                    <span className="text-slate-600 text-xs font-medium">
                      {edu.startDate} {edu.endDate ? `- ${edu.endDate}` : "- Obecnie"}
                    </span>
                  )}
                </div>
                <p className="text-slate-700 mt-1">
                  {edu.school ? (
                    edu.school
                  ) : (
                    <span className="print:hidden">Szkoła/uczelnia</span>
                  )}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <p className="text-xs sm:text-sm text-slate-400 italic print:hidden">
            Dodaj szkołę / uczelnię i kierunek.
          </p>
        )}
      </section>

      <section className={`mb-6 ${hasSkills ? "" : "print:hidden"}`}>
        <h2 className="text-base sm:text-lg font-bold font-serif text-slate-900 border-b border-primary/20 pb-1 mb-3">
          Umiejętności
        </h2>
        {hasSkills ? (
          <ul className="text-xs sm:text-sm text-slate-700 space-y-2">
            {skills.map((skill: Skill) => (
              <li key={skill.id} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 bg-primary/70 rounded-full shrink-0" />
                <div className="flex-1">
                  <div className="font-semibold text-slate-800">
                    {skill.name ? skill.name : <span className="print:hidden">Umiejętność</span>}
                  </div>
                  <div className="text-slate-600">
                    {skill.level ? skill.level : <span className="print:hidden" />}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs sm:text-sm text-slate-400 italic print:hidden">
            Dodaj 4–8 umiejętności dopasowanych do oferty pracy.
          </p>
        )}
      </section>

      <section className={`mb-6 ${hasLanguages ? "" : "print:hidden"}`}>
        <h2 className="text-base sm:text-lg font-bold font-serif text-slate-900 border-b border-primary/20 pb-1 mb-3">
          Języki obce
        </h2>
        {hasLanguages ? (
          <ul className="text-xs sm:text-sm text-slate-700 space-y-2">
            {languages.map((lang: Language) => (
              <li key={lang.id} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 bg-primary/70 rounded-full shrink-0" />
                <div className="flex-1">
                  <div className="font-semibold text-slate-800">
                    {lang.language ? (
                      lang.language
                    ) : (
                      <span className="print:hidden">Język</span>
                    )}
                  </div>
                  <div className="text-slate-600">
                    {lang.level ? lang.level : <span className="print:hidden" />}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs sm:text-sm text-slate-400 italic print:hidden">
            Dodaj języki i poziom znajomości.
          </p>
        )}
      </section>
    </div>
  );
}
