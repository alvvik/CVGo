import InputCustom from "@/components/InputCustom";
import { PersonalInfo } from "@/store/cvStore";
import type { ChangeEvent } from "react";

interface SummarySectionProps {
  summary: string;
  updatePersonal: (field: keyof PersonalInfo, value: string) => void;
}

export default function SummarySection({
  summary,
  updatePersonal,
}: SummarySectionProps) {
  return (
    <div className="rounded-2xl border border-primary/15 bg-background/90 p-4 ">
      <h2>Podsumowanie</h2>
      <InputCustom
        label="Krótki opis zawodowy"
        name="summary"
        type="textarea"
        placeholder="Pasjonat programowania z doświadczeniem w tworzeniu nowoczesnych aplikacji webowych."
        value={summary}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
          updatePersonal("summary", e.target.value)
        }
      />
    </div>
  );
}
