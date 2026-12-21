"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { isValidEmail, subscribeToNewsletter } from "@/lib/newsletter";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "error" | "success";

type NewsletterFormProps = {
  /** "dark" is for the forest-green footer. */
  tone?: "light" | "dark";
  buttonLabel?: string;
  className?: string;
};

export function NewsletterForm({
  tone = "light",
  buttonLabel = "Subscribe",
  className,
}: NewsletterFormProps) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const dark = tone === "dark";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address, like name@example.com.");
      return;
    }
    setStatus("submitting");
    const result = await subscribeToNewsletter(email);
    setStatus(result.ok ? "success" : "error");
    setMessage(result.message);
    if (result.ok) setEmail("");
  }

  const feedbackId = `${id}-feedback`;

  return (
    <form onSubmit={handleSubmit} noValidate className={className}>
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${id}-email`}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          aria-invalid={status === "error"}
          aria-describedby={feedbackId}
          className={cn(
            "min-h-11 w-full min-w-0 flex-1 rounded-sm border px-3.5 text-sm outline-offset-2 transition-colors duration-200 placeholder:text-muted/80 focus:border-gold",
            dark
              ? "border-gold/30 bg-forest-soft text-ivory placeholder:text-ivory/55 focus:bg-forest-soft/90"
              : "border-line bg-white text-forest focus:border-gold-deep",
            status === "error" && "border-terracotta",
          )}
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn btn-gold min-w-[8.5rem] disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
              Sending
            </>
          ) : (
            <>
              {buttonLabel}
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </>
          )}
        </button>
      </div>
      <AnimatePresence mode="wait">
        <motion.p
          key={status + message}
          id={feedbackId}
          role={status === "error" ? "alert" : "status"}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className={cn(
            "mt-2.5 flex min-h-5 items-center gap-1.5 text-xs leading-relaxed",
            status === "error" &&
              (dark ? "text-[#f0a79f]" : "font-medium text-terracotta"),
            status === "success" && (dark ? "text-gold-soft" : "font-medium text-forest"),
            (status === "idle" || status === "submitting") &&
              (dark ? "text-ivory/60" : "text-muted"),
          )}
        >
          {status === "success" && (
            <CheckCircle2 aria-hidden="true" className="size-3.5 shrink-0 text-gold" />
          )}
          {status === "idle" || status === "submitting"
            ? "Demo form: nothing is saved or sent yet."
            : message}
        </motion.p>
      </AnimatePresence>
    </form>
  );
}
