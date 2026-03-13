"use client";

import {zodResolver} from "@hookform/resolvers/zod";
import {motion} from "framer-motion";
import {useState} from "react";
import {useForm} from "react-hook-form";

import {contentHu} from "@/lib/content";
import {type ContactInput, contactSchema} from "@/lib/validations/contact";

import {Reveal} from "./Reveal";
import {Button} from "./ui/button";
import {Input} from "./ui/input";
import {Textarea} from "./ui/textarea";

type SubmitState = "idle" | "success" | "error";

export function Contact() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const {
    register,
    handleSubmit,
    formState: {errors, isSubmitting},
    reset
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: "",
      honeypot: ""
    }
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitState("idle");
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(values)
    });

    if (!response.ok) {
      setSubmitState("error");
      return;
    }

    setSubmitState("success");
    reset();
  });

  return (
    <section id="contact" className="section-padding">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
        <Reveal>
          <h2 className="section-title">{contentHu.contact.title}</h2>
          <p className="section-subtitle">{contentHu.contact.description}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <form
            onSubmit={onSubmit}
            className="rounded-2xl border border-slate-800 bg-surface/80 p-6"
            noValidate
          >
            <div className="grid gap-4">
              <div className="grid gap-2">
                <label htmlFor="name" className="text-sm text-text-secondary">
                  Név
                </label>
                <Input id="name" autoComplete="name" {...register("name")} />
                {errors.name ? (
                  <p className="text-xs text-primary">{errors.name.message}</p>
                ) : null}
              </div>

              <div className="grid gap-2">
                <label htmlFor="email" className="text-sm text-text-secondary">
                  Email
                </label>
                <Input id="email" type="email" autoComplete="email" {...register("email")} />
                {errors.email ? (
                  <p className="text-xs text-primary">{errors.email.message}</p>
                ) : null}
              </div>

              <div className="grid gap-2">
                <label htmlFor="company" className="text-sm text-text-secondary">
                  Cég
                </label>
                <Input id="company" autoComplete="organization" {...register("company")} />
                {errors.company ? (
                  <p className="text-xs text-primary">{errors.company.message}</p>
                ) : null}
              </div>

              <div className="grid gap-2">
                <label htmlFor="message" className="text-sm text-text-secondary">
                  Projekt röviden
                </label>
                <Textarea id="message" {...register("message")} />
                {errors.message ? (
                  <p className="text-xs text-primary">{errors.message.message}</p>
                ) : null}
              </div>

              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
                {...register("honeypot")}
              />

              <Button disabled={isSubmitting} type="submit" className="mt-2">
                {isSubmitting ? "Küldés..." : contentHu.contact.submit}
              </Button>
            </div>
            <motion.p
              aria-live="polite"
              className="mt-4 text-sm text-text-secondary"
              initial={{opacity: 0}}
              animate={{opacity: submitState === "idle" ? 0 : 1}}
            >
              {submitState === "success" ? contentHu.contact.success : null}
              {submitState === "error" ? contentHu.contact.error : null}
            </motion.p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
