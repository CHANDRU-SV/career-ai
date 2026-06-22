"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";

type CollapsibleSectionProps = {
  title: string;
  number: number;
  children: ReactNode;
  defaultOpen?: boolean;
};

/**
 * Collapsible resume section for better form organization
 */
export function CollapsibleSection({
  title,
  number,
  children,
  defaultOpen = true,
}: CollapsibleSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between bg-slate-50 px-6 py-4 hover:bg-slate-100"
      >
        <h2 className="text-lg font-semibold text-slate-900">
          <span className="text-blue-600">{number}.</span> {title}
        </h2>
        <ChevronDown
          size={20}
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="space-y-4 border-t border-slate-200 p-6">
          {children}
        </div>
      )}
    </div>
  );
}
