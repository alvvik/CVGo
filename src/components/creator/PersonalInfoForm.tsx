import InputCustom from "@/components/InputCustom";
import { type ChangeEvent } from "react";
import { CVState, PersonalInfo } from "@/store/cvStore";
import Image from "next/image";

interface PersonalInfoFormProps {
  personalInfo: CVState["data"]["personalInfo"];
  updatePersonal: (field: keyof PersonalInfo, value: string) => void;
}

const isValidPhone = (value: string) => /^\d{3}-\d{3}-\d{3}$/.test(value);

const formatPhoneDraft = (raw: string) => {
  const digits = raw.replace(/\D/g, "").slice(0, 9);

  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
};

export default function PersonalInfoForm({
  personalInfo,
  updatePersonal,
}: PersonalInfoFormProps) {
  const handlePhotoUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updatePersonal("photo", reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="rounded-2xl border border-primary/15 bg-background/90 p-4 ">
      <h2>Dane osobowe</h2>

      <div className="space-y-4">
        <InputCustom
          label="Imię i nazwisko"
          name="fullName"
          type="text"
          placeholder="Jan Kowalski"
          value={personalInfo.fullName}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            updatePersonal("fullName", e.target.value)
          }
        />
        <InputCustom
          label="Stanowisko"
          name="title"
          type="text"
          placeholder="Specjalista"
          value={personalInfo.title}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            updatePersonal("title", e.target.value)
          }
        />
        <InputCustom
          label="Email"
          name="email"
          type="email"
          placeholder="jan@example.com"
          value={personalInfo.email}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            updatePersonal("email", e.target.value)
          }
        />

        <InputCustom
          label="Telefon"
          name="phone"
          type="tel"
          placeholder="111-222-333"
          pattern="[0-9]{3}-[0-9]{3}-[0-9]{3}"
          defaultValue={personalInfo.phone}
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            const formatted = formatPhoneDraft(e.target.value);
            e.target.value = formatted;
            if (isValidPhone(formatted)) {
              updatePersonal("phone", formatted);
              return;
            }
            const digits = formatted.replace(/\D/g, "");
            if (digits.length === 0) {
              updatePersonal("phone", "");
            }
          }}
          title="Wprowadź poprawny numer telefonu w formacie 111-222-333"
        />

        <InputCustom
          label="Adres"
          name="address"
          type="text"
          placeholder="Warszawa, Polska"
          value={personalInfo.address}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            updatePersonal("address", e.target.value)
          }
        />
        <InputCustom
          label="LinkedIn"
          name="linkedin"
          type="text"
          placeholder="linkedin.com/in/jankowalski"
          value={personalInfo.linkedin}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            updatePersonal("linkedin", e.target.value)
          }
        />

        <div className="space-y-3">
          <label className="block text-sm font-medium text-text">
            Zdjęcie profilowe
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            className="block w-full rounded-xl border border-primary/15 bg-white/80 px-3 py-2 text-sm text-text file:mr-3 file:rounded-lg file:border-0 file:bg-primary file:px-3 file:py-2 file:text-white"
          />

          {personalInfo.photo ? (
            <div className="flex items-center gap-3 rounded-xl border border-primary/15 bg-background p-3">
              <Image
                src={personalInfo.photo}
                alt="Podgląd zdjęcia profilowego"
                className="h-16 w-16 rounded-full object-cover border border-primary/15"
              />
              <button
                type="button"
                onClick={() => updatePersonal("photo", "")}
                className="text-sm text-red-500 hover:text-red-600"
              >
                Usuń zdjęcie
              </button>
            </div>
          ) : (
            <p className="text-sm text-text/60">
              Brak Twojego zdjęcia profilowego. Możesz je dodać, aby Twoje CV
              wyglądało bardziej profesjonalnie. Zwiększa to również szanse na
              przyciągnięcie uwagi rekrutera. Pamiętaj, aby zdjęcie było
              aktualne i przedstawiało Cię w pozytywnym świetle.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
