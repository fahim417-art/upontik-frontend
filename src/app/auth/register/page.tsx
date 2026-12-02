"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { User, Mail, Lock, Phone, ArrowRight, AlertCircle, Loader2, Sparkles } from "lucide-react";
import { GoogleSignInButton } from "@/components/auth/GoogleSignInButton";
import { FloralCorner } from "@/components/ui/FloralMotif";

export default function RegisterPage() {
  const router = useRouter();
  const { setUser, showToast } = useStore();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ name, email, phone, password }),
      });
      const data = await res.json();

      if (data.success) {
        if (data.token || data.data?.token) {
          try {
            localStorage.setItem("upontik_token", data.token || data.data?.token);
          } catch {}
        }
        setUser(data.data);
        showToast("Welcome to UPONTIK! Account created.", "success");
        router.push("/account");
      } else {
        setError(data.error || "Registration failed. Please check your details.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-br from-[#FAF6F0] via-[#F5ECE0] to-[#EFE0CC] dark:from-[#0E0C0A] dark:via-[#16110D] dark:to-[#0A0806]">
      <AnnouncementBar />
      <Navbar />

      <div className="flex-1 relative flex items-center justify-center px-4 sm:px-6 lg:px-8 py-14 sm:py-20 overflow-hidden">
        {/* Animated Ambient Orbs */}
        <motion.div
          animate={{ y: [0, -18, 0], x: [0, 14, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 right-12 w-64 h-64 rounded-full bg-[#E87A30]/15 blur-3xl pointer-events-none"
        />
        <motion.div
          animate={{ y: [0, 20, 0], x: [0, -12, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 left-12 w-72 h-72 rounded-full bg-[#D49542]/20 blur-3xl pointer-events-none"
        />

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-md w-full bg-white/80 dark:bg-[#171411]/85 backdrop-blur-xl border border-white/60 dark:border-[#D49542]/25 shadow-2xl rounded-xl p-6 sm:p-10"
        >
          <FloralCorner position="top-left" className="text-[#E87A30]/45 w-10 h-10 top-2 left-2" />
          <FloralCorner position="bottom-right" className="text-[#D49542]/45 w-10 h-10 bottom-2 right-2" />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.45 }}
            className="text-center mb-7"
          >
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wideDisplay text-[#C85A17] dark:text-[#FF944D] font-bold mb-1.5">
              <Sparkles className="w-3 h-3" />
              <span>Join the Heritage Studio</span>
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl text-charcoal dark:text-[#FAF6F0] font-normal">
              Create Account
            </h1>
            <p className="text-xs text-charcoal-muted dark:text-[#A39789] mt-2">
              Register for streamlined delivery tracking, wishlist sync, and collector updates.
            </p>
          </motion.div>

          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-6 p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-lg text-xs text-red-700 dark:text-red-300 flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </motion.div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.18 }}>
              <label className="block text-xs font-medium text-charcoal dark:text-[#F5EFE8] mb-1">
                Full Name *
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Samira Rahman"
                  required
                  className="w-full pl-9 pr-3 py-2.5 bg-ivory dark:bg-[#1E1A16] border border-sand dark:border-[#3A3128] rounded-lg text-xs text-charcoal dark:text-[#FAF6F0] focus:outline-none focus:border-[#E87A30]"
                />
                <User className="w-4 h-4 text-charcoal-muted absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.22 }}>
              <label className="block text-xs font-medium text-charcoal dark:text-[#F5EFE8] mb-1">
                Email Address *
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="samira@example.com"
                  required
                  className="w-full pl-9 pr-3 py-2.5 bg-ivory dark:bg-[#1E1A16] border border-sand dark:border-[#3A3128] rounded-lg text-xs text-charcoal dark:text-[#FAF6F0] focus:outline-none focus:border-[#E87A30]"
                />
                <Mail className="w-4 h-4 text-charcoal-muted absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.26 }}>
              <label className="block text-xs font-medium text-charcoal dark:text-[#F5EFE8] mb-1">
                Mobile Number (Optional)
              </label>
              <div className="relative">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+880 1711-000000"
                  className="w-full pl-9 pr-3 py-2.5 bg-ivory dark:bg-[#1E1A16] border border-sand dark:border-[#3A3128] rounded-lg text-xs text-charcoal dark:text-[#FAF6F0] focus:outline-none focus:border-[#E87A30]"
                />
                <Phone className="w-4 h-4 text-charcoal-muted absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
              <label className="block text-xs font-medium text-charcoal dark:text-[#F5EFE8] mb-1">
                Create Password *
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  required
                  minLength={6}
                  className="w-full pl-9 pr-3 py-2.5 bg-ivory dark:bg-[#1E1A16] border border-sand dark:border-[#3A3128] rounded-lg text-xs text-charcoal dark:text-[#FAF6F0] focus:outline-none focus:border-[#E87A30]"
                />
                <Lock className="w-4 h-4 text-charcoal-muted absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-gradient-to-r from-[#2D180E] via-[#4A2511] to-[#2D180E] hover:from-[#C85A17] hover:to-[#E87A30] text-ivory text-xs uppercase tracking-editorial font-bold rounded-lg flex items-center justify-center gap-2 shadow-lg transition-all mt-6 disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#FF944D]" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <span>Register Account</span>
                  <ArrowRight className="w-4 h-4 text-[#FF944D]" />
                </>
              )}
            </motion.button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-sand/70 dark:bg-[#2C2620]" />
            <span className="text-[10px] uppercase tracking-wider text-charcoal-muted font-mono">
              OR
            </span>
            <div className="h-px flex-1 bg-sand/70 dark:bg-[#2C2620]" />
          </div>
          <GoogleSignInButton label="Continue with Google" redirectTo="/account" />

          <div className="mt-8 pt-6 border-t border-sand/50 dark:border-[#2C2620] text-center text-xs text-charcoal dark:text-[#A39789]">
            Already have an account?{" "}
            <Link
              href="/auth/login"
              className="text-[#C85A17] dark:text-[#FF944D] font-bold hover:underline"
            >
              Sign In
            </Link>
          </div>
        </motion.div>
      </div>

      <Footer />
    </main>
  );
}
