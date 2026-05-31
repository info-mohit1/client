import { SignUp } from "@clerk/react";
import { Link } from "wouter";
import { MapPin, Users, Trophy } from "lucide-react";

const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

const perks = [
  { icon: MapPin, text: "Book top-rated facilities instantly" },
  { icon: Users, text: "Join thousands of active players" },
  { icon: Trophy, text: "20+ venues across Dhaka" },
];

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-5/12 flex-col justify-between bg-[#0a0f1e] text-white p-10 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=1200&auto=format')" }}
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
              Your game,<br />your schedule.
            </h2>
            <p className="text-white/60 text-lg">
              Join SportNest and unlock the best sports venues in Dhaka — a few taps away.
            </p>
          </div>
          <div className="space-y-4">
            {perks.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 text-white/80">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-emerald-400" />
                </div>
                <span className="text-sm font-medium">{text}</span>
              </div>
            ))}
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-sm text-white/60 leading-relaxed">
            Free to join. Only pay when you book a venue.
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
          <SignUp
            routing="path"
            path={`${basePath}/sign-up`}
            signInUrl={`${basePath}/sign-in`}
          />
        </div>
      </div>
    </div>
  );
}
