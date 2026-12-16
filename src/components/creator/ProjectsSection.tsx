import ButtonCustom from "@/components/ButtonCustom";
import InputCustom from "@/components/InputCustom";
import type { Project } from "@/store/cvStore";
import { createId } from "@/lib/utils";
import type { ChangeEvent } from "react";

interface ProjectsSectionProps {
  projects: Project[];
  addProject: (project: Project) => void;
  removeProject: (id: string) => void;
  updateProject: (
    id: string,
    field: keyof Project,
    value: string,
  ) => void;
}

export default function ProjectsSection({
  projects,
  addProject,
  removeProject,
  updateProject,
}: ProjectsSectionProps) {
  return (
    <div className="rounded-2xl border border-primary/15 bg-background/90 p-4">
      <div className="mb-4 flex items-center justify-between">
        <h2>Projekty</h2>
        <ButtonCustom
          onClick={() => {
            addProject({
              id: createId(),
              name: "",
              description: "",
              startDate: "",
              endDate: "",
              link: "",
            });
          }}
          className="text-sm"
        >
          + Dodaj
        </ButtonCustom>
      </div>

      <div className="space-y-4">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="rounded-2xl border border-primary/15 bg-background/80 p-4"
          >
            <div className="space-y-4">
              <InputCustom
                label="Nazwa projektu"
                name={`project-name-${proj.id}`}
                type="text"
                placeholder="np. Kampania marketingowa, Strona firmowa"
                value={proj.name}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProject(proj.id, "name", e.target.value)
                }
              />

              <InputCustom
                label="Opis projektu"
                name={`project-description-${proj.id}`}
                type="textarea"
                placeholder="Krótki opis: co zrobiłeś/aś, jakie technologie i jaki efekt."
                value={proj.description}
                onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                  updateProject(proj.id, "description", e.target.value)
                }
              />

              <div className="grid gap-4 md:grid-cols-2">
                <InputCustom
                  label="Data rozpoczęcia"
                  name={`project-start-${proj.id}`}
                  type="date"
                  value={proj.startDate}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    updateProject(proj.id, "startDate", e.target.value)
                  }
                />

                <InputCustom
                  label="Data zakończenia"
                  name={`project-end-${proj.id}`}
                  type="date"
                  value={proj.endDate}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    updateProject(proj.id, "endDate", e.target.value)
                  }
                />
              </div>

              <InputCustom
                label="Link projektu (opcjonalny)"
                name={`project-link-${proj.id}`}
                type="url"
                placeholder="https://..."
                value={proj.link || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProject(proj.id, "link", e.target.value)
                }
              />

              <ButtonCustom
                onClick={() => removeProject(proj.id)}
                className="w-full bg-red-500/10 text-red-500 hover:bg-red-500/20"
              >
                Usuń projekt
              </ButtonCustom>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
