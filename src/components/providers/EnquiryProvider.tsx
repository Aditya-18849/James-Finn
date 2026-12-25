"use client";

import {
  createContext,
  use,
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { emptyEnquiry, type Enquiry } from "@/lib/enquiry";

type EnquiryContextValue = {
  enquiry: Enquiry;
  update: (patch: Partial<Enquiry>) => void;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

/** Holds the enquiry so the quiz and coaching cards can fill it in. */
export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [enquiry, setEnquiry] = useState<Enquiry>(emptyEnquiry);
  const update = useCallback(
    (patch: Partial<Enquiry>) => setEnquiry((e) => ({ ...e, ...patch })),
    [],
  );
  const value = useMemo(() => ({ enquiry, update }), [enquiry, update]);
  return <EnquiryContext value={value}>{children}</EnquiryContext>;
}

export function useEnquiry() {
  const value = use(EnquiryContext);
  if (!value) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return value;
}
