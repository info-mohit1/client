import { SignIn } from "@clerk/react";
import { Link } from "wouter";
import { Shield, Clock, Dumbbell } from "lucide-react";

const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

const features = [
  { icon: Shield, text: "Secure, instant confirmations" },
  { icon: Clock, text: "Book 24 hours in advance" },
  { icon: Dumbbell, text: "5 sport types, 20+ venues" },
];

export default function SignInPage() {
  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-5/12 flex-col justify-between bg-[#0a0f1e] text-white p-10 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1200&auto=format')" }}
        />
        <div className="relative z-10">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center font-bold text-lg">S</div>
              <span className="text-xl font-bold tracking-tight">SportNest</span>
            </div>
          </Link>
        </div>
        <div className="relative z-10 space-y-8">
          <div>
            <h2 className="text-4xl font-extrabold leading-tight mb-3">
              Ready to play?<br />Sign in and go.
            </h2>
            <p className="text-white/60 text-lg">
              Your preferred venues, your regular slots — all waiting for you.
            </p>
          </div>
          <div className="space-y-4">
            {features.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 text-white/80">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-emerald-400" />
                </div>
                <span className="text-sm font-medium">{text}</span>
              </div>
            ))}
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <p className="text-white/70 text-sm italic leading-relaxed">
              "SportNest made booking our Friday football session so easy. No calls, no waiting — just pick a slot and show up."
            </p>
            <div className="mt-3 flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-xs font-bold">R</div>
              <div>
                <p className="text-white text-xs font-semibold">Rafi K.</p>
                <p className="text-white/40 text-xs">Weekly player since 2024</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative z-10 text-white/30 text-xs">
          &copy; {new Date().getFullYear()} SportNest. All rights reserved.
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 bg-slate-50">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center font-bold text-white text-sm">S</div>
            <span className="text-lg font-bold text-slate-900">SportNest</span>
          </div>
          <SignIn
            routing="path"
            path={`${basePath}/sign-in`}
            signUpUrl={`${basePath}/sign-up`}
          />
        </div>
      </div>
    </div>
  );
}
