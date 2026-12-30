import { startTransition, type FormEvent } from "react";
// Preserve uncontrolled fields across validation errors and failed deliveries.
export function keepEntry(action: (data: FormData) => void, pending: boolean) {
  return (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pending) return;
    const data = new FormData(e.currentTarget);
    startTransition(() => action(data));
  };
}
