"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import QuantraLogo from "@/components/QuantraLogo";
import { createSession, DEMO_CREDENTIALS, isAuthenticated } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState(DEMO_CREDENTIALS.email);
  const [password, setPassword] = useState(DEMO_CREDENTIALS.password);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      router.replace("/onboarding");
    }
  }, [router]);

  function handleLoginSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage("");

    if (!email.trim() || !password.trim()) {
      setErrorMessage("Enter both your email and password to continue.");
      return;
    }

    if (
      email.trim().toLowerCase() !== DEMO_CREDENTIALS.email ||
      password !== DEMO_CREDENTIALS.password
    ) {
      setErrorMessage("Use the demo account credentials shown below to log in.");
      return;
    }

    setIsSubmitting(true);
    createSession();
    router.push("/onboarding");
  }

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-2">
      <section className="flex items-center justify-center bg-white px-6 py-10 md:px-10">
        <div className="w-full max-w-[440px]">
          <div className="mb-14 flex justify-center lg:justify-start">
            <QuantraLogo />
          </div>

          <div className="mb-8 text-center lg:text-left">
            <h1 className="text-[2.45rem] font-semibold tracking-[-0.04em] text-[#101B3A]">
              Hi, Welcome
            </h1>
            <p className="mt-2 text-lg text-[#7A879C]">
              Please login to your account to continue
            </p>
          </div>

          <div className="mb-8 flex rounded-[14px] bg-[#F2F3F6] p-1">
            <button
              type="button"
              onClick={() => setActiveTab("login")}
              className={`flex-1 rounded-[11px] py-2 text-[14px] font-medium transition ${
                activeTab === "login"
                  ? "bg-white text-[#101B3A] shadow-[0_4px_12px_rgba(15,23,42,0.06)]"
                  : "text-[#5F6E85]"
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("signup")}
              className={`flex-1 rounded-[11px] py-2 text-[14px] font-medium transition ${
                activeTab === "signup"
                  ? "bg-white text-[#101B3A] shadow-[0_4px_12px_rgba(15,23,42,0.06)]"
                  : "text-[#5F6E85]"
              }`}
            >
              Sign Up
            </button>
          </div>

          {activeTab === "login" ? (
            <form
              onSubmit={handleLoginSubmit}
              className="space-y-5"
            >
              <div>
                <label className="mb-2 block text-[14px] font-medium text-[#101B3A]">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-[13px] border border-[#4B76FF] bg-white px-5 py-[13px] text-[14px] text-[#4B76FF] outline-none transition focus:ring-2 focus:ring-[#D9E4FF]"
                />
              </div>

              <div>
                <label className="mb-2 block text-[14px] font-medium text-[#101B3A]">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="8+ Characters"
                    className="w-full rounded-[13px] border border-[#D8DEE8] bg-white px-5 py-[13px] pr-12 text-[14px] text-[#101B3A] placeholder:text-[#A1AAB8] outline-none transition focus:border-[#4B76FF] focus:ring-2 focus:ring-[#D9E4FF]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A1AAB8] transition hover:text-[#5F6E85]"
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <div className="text-right">
                <Link
                  href="/forgot-password"
                  className="text-[14px] font-medium text-[#101B3A] transition hover:text-primary"
                >
                  Forgot Password?
                </Link>
              </div>

              {errorMessage ? (
                <div className="rounded-[13px] border border-[#F3C7CD] bg-[#FFF5F6] px-4 py-3 text-sm text-[#C94A62]">
                  {errorMessage}
                </div>
              ) : null}

              <button
                type="submit"
                className="w-full rounded-[13px] bg-[#4B76FF] py-[13px] text-[15px] font-medium text-white transition hover:bg-[#365FE3] disabled:cursor-not-allowed disabled:bg-[#90A8FF]"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Logging In..." : "Log In"}
              </button>

              <div className="rounded-[13px] bg-[#F6F8FC] px-4 py-3 text-sm text-[#5F6E85]">
                Demo login: <span className="font-semibold text-[#101B3A]">{DEMO_CREDENTIALS.email}</span> /{" "}
                <span className="font-semibold text-[#101B3A]">{DEMO_CREDENTIALS.password}</span>
              </div>

              <p className="text-center text-[14px] text-[#7A879C]">
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  onClick={() => setActiveTab("signup")}
                  className="font-semibold text-[#4B76FF]"
                >
                  Sign Up
                </button>
              </p>
            </form>
          ) : (
            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
              <div>
                <label className="mb-2 block text-[14px] font-medium text-[#101B3A]">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="johndoe@gmail.com"
                  className="w-full rounded-[13px] border border-[#D8DEE8] bg-white px-5 py-[13px] text-[14px] text-[#101B3A] placeholder:text-[#A1AAB8] outline-none transition focus:border-[#4B76FF] focus:ring-2 focus:ring-[#D9E4FF]"
                />
              </div>

              <div>
                <label className="mb-2 block text-[14px] font-medium text-[#101B3A]">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="8+ Characters"
                  className="w-full rounded-[13px] border border-[#D8DEE8] bg-white px-5 py-[13px] text-[14px] text-[#101B3A] placeholder:text-[#A1AAB8] outline-none transition focus:border-[#4B76FF] focus:ring-2 focus:ring-[#D9E4FF]"
                />
              </div>

              <div>
                <label className="mb-2 block text-[14px] font-medium text-[#101B3A]">
                  Confirm Password
                </label>
                <input
                  type="password"
                  placeholder="8+ Characters"
                  className="w-full rounded-[13px] border border-[#D8DEE8] bg-white px-5 py-[13px] text-[14px] text-[#101B3A] placeholder:text-[#A1AAB8] outline-none transition focus:border-[#4B76FF] focus:ring-2 focus:ring-[#D9E4FF]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-[13px] bg-[#4B76FF] py-[13px] text-[15px] font-medium text-white transition hover:bg-[#365FE3]"
              >
                Sign Up
              </button>

              <p className="text-center text-[14px] text-[#7A879C]">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => setActiveTab("login")}
                  className="font-semibold text-[#4B76FF]"
                >
                  Log In
                </button>
              </p>
            </form>
          )}

          <div className="mt-10 border-t border-[#E3E8F0] pt-7">
            <div className="flex items-center justify-center gap-10 text-[14px] text-[#7A879C] lg:justify-start">
              <Link href="/terms" className="transition hover:text-[#101B3A]">
                Terms of Use
              </Link>
              <Link href="/privacy" className="transition hover:text-[#101B3A]">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative hidden overflow-hidden bg-[#F4F7FD] lg:flex lg:items-center lg:justify-center">
        <div className="relative flex h-full w-full flex-col items-center justify-center px-10 py-12">
          <Image
            src="/images/trading-illustration.png"
            alt="AI-Driven Trading"
            width={760}
            height={760}
            className="h-auto w-[82%] max-w-[690px] object-contain"
            priority
          />
        </div>
      </section>
    </div>
  );
}
