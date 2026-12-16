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

export default function ModernCV({ data }: Props) {
  const p = data.personalInfo;

  const hasLanguages = data.languages?.length > 0;
  const hasSkills = data.skills?.length > 0;
  const hasExperiences = data.experiences?.length > 0;
  const hasProjects = data.projects?.length > 0;
  const hasEducation = data.education?.length > 0;

  return (
    <div className="w-full h-full bg-white text-slate-800">
      <div className="print:min-h-screen flex flex-col sm:flex-row">
        <aside className="w-full sm:w-1/3 bg-gradient-to-b from-indigo-950 to-indigo-900 text-white p-4 sm:p-6">
          {p.photo ? (
            <div className="mb-6">
              <Image
                src={p.photo}
                alt={p.fullName || "Zdjęcie"}
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover mx-auto border-4 border-indigo-700/80"
                loading="lazy"
                decoding="async"
              />
            </div>
          ) : (
            <div className="mb-6" aria-hidden="true">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border border-indigo-200/50 bg-indigo-50/20 print:hidden" />
            </div>
          )}

          <section className="mb-6">
            <h2 className="text-base sm:text-lg font-bold text-indigo-200 mb-3">
              Kontakt
            </h2>
            <div className="space-y-2 text-xs sm:text-sm">
              {p.email && (
                <div className="flex items-start gap-2">
                  <span className="text-indigo-300">Email:</span>
                  <span className="break-all">{p.email}</span>
                </div>
              )}
              {p.phone && (
                <div className="flex items-start gap-2">
                  <span className="text-indigo-300">Telefon:</span>
                  <span>{p.phone}</span>
                </div>
              )}
              {p.address && (
                <div className="flex items-start gap-2">
                  <span className="text-indigo-300">Adres:</span>
                  <span>{p.address}</span>
                </div>
              )}
              {p.linkedin && (
                <div className="flex items-start gap-2">
                  <span className="text-indigo-300">LinkedIn:</span>
                  <span className="break-all">{p.linkedin}</span>
                </div>
              )}

              {!p.email && !p.phone && !p.address && !p.linkedin && (
                <p className="text-indigo-200/70 text-xs italic print:hidden">
                  Dodaj dane kontaktowe
                </p>
              )}
            </div>
          </section>

          <section className="mb-6">
            <h2 className="text-base sm:text-lg font-bold text-indigo-200 mb-3">
              Języki
            </h2>
            {hasLanguages ? (
              <ul className="space-y-2 text-xs sm:text-sm">
                {data.languages.map((lang: Language) => (
                  <li key={lang.id} className="flex justify-between gap-3">
                    <span className="font-medium">
                      {lang.language ? (
                        lang.language
                      ) : (
                        <span className="print:hidden">Język</span>
                      )}
                    </span>
                    <span className="text-indigo-300">
                      {lang.level ? (
                        lang.level
                      ) : (
                        <span className="print:hidden" />
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-indigo-200/70 text-xs italic print:hidden">
                Dodaj języki i poziom.
              </p>
            )}
          </section>
        </aside>

        <main className="flex-1 p-4 sm:p-6">
          <header className="mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-indigo-900 tracking-tight">
              {p.fullName ? (
                p.fullName
              ) : (
                <span>Twoje imię i nazwisko</span>
              )}
            </h1>
            <p className="text-base sm:text-lg text-indigo-700 font-semibold mt-1">
              {p.title ? p.title : <span>Twoje stanowisko</span>}
            </p>
          </header>

          <section className="mb-6">
            <h2 className="text-base sm:text-lg font-bold text-indigo-900 border-b-2 border-indigo-200 pb-1 mb-3">
              Podsumowanie
            </h2>
            {p.summary ? (
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {p.summary}
              </p>
            ) : (
              <p className="text-xs sm:text-sm text-slate-400 italic leading-relaxed print:hidden">
                Dodaj 2–3 zdania o sobie.
              </p>
            )}
          </section>

          <section className="mb-6">
            <h2 className="text-base sm:text-lg font-bold text-indigo-200 mb-3">
              Umiejętności
            </h2>
            {hasSkills ? (
              <div className="space-y-3">
                {data.skills.map((skill: Skill) => (
                  <article
                    key={skill.id}
                    className="text-xs sm:text-sm border border-indigo-200/60 bg-indigo-50/40 rounded-xl px-3 py-2"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-bold text-slate-900">
                        {skill.name ? (
                          skill.name
                        ) : (
                          <span className="print:hidden">Umiejętność</span>
                        )}
                      </h3>
                      <span className="text-indigo-700 font-semibold text-xs">
                        {skill.level ? skill.level : <span className="print:hidden" />}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-xs sm:text-sm text-slate-400 italic print:hidden">
                Dodaj 4–8 umiejętności.
              </p>
            )}
          </section>

          <section className="mb-6">
            <h2 className="text-base sm:text-lg font-bold text-indigo-900 border-b-2 border-indigo-200 pb-1 mb-3">
              Doświadczenie zawodowe
            </h2>
            {hasExperiences ? (
              <div className="space-y-4">
                {data.experiences.map((exp: Experience) => (
                  <article
                    key={exp.id}
                    className="text-xs sm:text-sm border-l-4 border-indigo-500 pl-4 bg-indigo-50/35 rounded-r-xl py-1"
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
                        <span className="text-indigo-600 text-xs font-semibold">
                          {exp.startDate} {exp.endDate ? `- ${exp.endDate}` : "- Obecnie"}
                        </span>
                      )}
                    </div>
                    <p className="font-semibold text-indigo-700 mt-1">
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

          <section className="mb-6">
            <h2 className="text-base sm:text-lg font-bold text-indigo-900 border-b-2 border-indigo-200 pb-1 mb-3">
              Projekty
            </h2>
            {hasProjects ? (
              <div className="space-y-3">
                {data.projects.map((proj: Project) => (
                  <article
                    key={proj.id}
                    className="text-xs sm:text-sm border border-indigo-200/60 bg-indigo-50/35 rounded-xl px-3 py-2"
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
                        <span className="text-indigo-600 text-xs font-semibold">
                          {proj.startDate} {proj.endDate ? `- ${proj.endDate}` : "- Obecnie"}
                        </span>
                      )}
                    </div>

                    <p className="text-slate-700 mt-1 leading-relaxed">
                      {proj.description ? (
                        proj.description
                      ) : (
                        <span className="print:hidden">Opis projektu</span>
                      )}
                    </p>

                    {proj.link ? (
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-indigo-700 underline mt-1 block break-all"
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

          <section className="mb-6">
            <h2 className="text-base sm:text-lg font-bold text-indigo-900 border-b-2 border-indigo-200 pb-1 mb-3">
              Wykształcenie
            </h2>
            {hasEducation ? (
              <div className="space-y-3">
                {data.education.map((edu: Education) => (
                  <article
                    key={edu.id}
                    className="text-xs sm:text-sm border-l-4 border-indigo-300 pl-4 bg-indigo-50/35 rounded-r-xl py-1"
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
                        <span className="text-indigo-600 text-xs font-semibold">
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
        </main>
      </div>
    </div>
  );
}
