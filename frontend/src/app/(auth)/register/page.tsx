"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Loader2, Lock, Mail, User as UserIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/shared/field";
import { useAuth } from "@/store/auth-provider";
import { ApiError } from "@/lib/api";

const benefits = [
  "Free forever plan — no credit card",
  "Unlimited mentor conversations on Pro",
  "Cancel or upgrade anytime",
];

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [form, setForm] = React.useState({
    full_name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = React.useState(false);

  const update =
    (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }
    setLoading(true);
    try {
      const user = await register(form);
      toast.success(`Welcome aboard, ${user.full_name.split(" ")[0]}! 🎉`);
      router.push("/dashboard");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mb-7">
        <h1 className="text-3xl font-semibold tracking-tight">
          Create your account
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Start free. Meet your AI mentor in seconds.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <Field
          id="full_name"
          label="Full name"
          icon={<UserIcon className="size-4" />}
          value={form.full_name}
          onChange={update("full_name")}
          placeholder="Jordan Rivera"
          required
        />
        <Field
          id="email"
          label="Email"
          icon={<Mail className="size-4" />}
          type="email"
          value={form.email}
          onChange={update("email")}
          placeholder="you@example.com"
          required
        />
        <Field
          id="password"
          label="Password"
          icon={<Lock className="size-4" />}
          type="password"
          value={form.password}
          onChange={update("password")}
          placeholder="At least 8 characters"
          required
        />

        <Button
          type="submit"
          variant="gradient"
          size="lg"
          className="w-full"
          disabled={loading}
        >
          {loading ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <>
              Create account <ArrowRight className="size-4" />
            </>
          )}
        </Button>
      </form>

      <ul className="mt-6 space-y-2">
        {benefits.map((b) => (
          <li key={b} className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            {b}
          </li>
        ))}
      </ul>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </motion.div>
  );
}
