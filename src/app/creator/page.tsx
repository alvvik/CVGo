"use client";

import StartPopout from "@/components/creator/StartPopout/StartPopout";
import { useCVStore } from "@/store/cvStore";
import { templatesMap } from "@/components/CVTemplates/templates";
import { useState, useRef } from "react";
import Sidebar from "@/components/creator/Sidebar";

export default function EditorPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const cvRef = useRef<HTMLDivElement>(null);
  const { data, templateId } = useCVStore();

  return (
    <>
      <div className="flex h-screen overflow-hidden bg-background text-text print:block print:h-auto print:overflow-visible print:bg-white">
        <div className="hidden w-full max-w-xl border-r border-primary/15 bg-background/70 backdrop-blur lg:block print:hidden">
          <div className="h-full">
            <Sidebar cvRef={cvRef} />
          </div>
        </div>

        <div className="flex flex-1 items-stretch justify-center bg-background p-2 md:p-4 lg:p-8 print:flex print:w-full print:max-w-none print:p-0 print:bg-white">
          <div
            ref={cvRef}
            className="cv-print-sheet flex h-full min-h-0 w-full max-w-full flex-col justify-start md:justify-between bg-white text-black p-4 sm:max-w-md sm:p-6 md:max-w-xl lg:max-w-2xl lg:aspect-[1/1.414] rounded-2xl shadow-sm ring-1 ring-primary/10 overflow-y-auto print:w-full print:max-w-none print:aspect-auto print:p-0 print:shadow-none print:ring-0"
          >
            {(() => {
              const Selected = templatesMap[templateId];
              if (!Selected) return <div>Brak szablonu</div>;
              return <Selected data={data} />;
            })()}
          </div>
        </div>

        <button
          onClick={() => setMobileOpen(true)}
          className="lg:hidden print:hidden fixed bottom-4 left-1/2 z-40 -translate-x-1/2 rounded-full bg-primary px-4 py-2 shadow-lg transition hover:bg-primary/90 focus:outline-none focus:ring-4 focus:ring-primary/25"
        >
          Edytuj
        </button>

        <div
          className={`lg:hidden fixed inset-x-0 bottom-0 z-50 transition-transform duration-300 print:hidden ${
            mobileOpen ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <div className="h-[85dvh] max-h-[85dvh] overflow-hidden rounded-t-xl border-t border-primary/20 bg-background/95 shadow-2xl backdrop-blur">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-primary/10 bg-background/95 p-4 backdrop-blur">
              <h3 className="font-semibold">Edycja</h3>
              <button
                onClick={() => setMobileOpen(false)}
                className="rounded bg-primary/10 px-3 py-1"
              >
                Zamknij
              </button>
            </div>
            <div className="h-[calc(85dvh-73px)] overflow-y-auto overscroll-contain p-4 pb-[max(4px,env(safe-area-inset-bottom))]">
              <Sidebar cvRef={cvRef} />
            </div>
          </div>
        </div>
      </div>
      <div className="hidden lg:block">
        <StartPopout />
      </div>
    </>
  );
}
