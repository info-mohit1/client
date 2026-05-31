import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link, useLocation } from "wouter";
import { useGetFacilities } from "@/api";
import { FacilityCard } from "@/components/FacilityCard";
import {
  ArrowRight, MapPin, Clock, Star, Users, CheckCircle,
  Dumbbell, Waves, Trophy, ChevronRight, PhoneCall
} from "lucide-react";

const SPORT_TYPES = [
  { label: "Football", icon: "⚽", img: "https://images.unsplash.com/photo-1556056504-5c7696c4c28d?w=400&auto=format", color: "from-green-600 to-green-800" },
  { label: "Badminton", icon: "🏸", img: "https://images.unsplash.com/photo-1613918431703-aa50889e3be8?w=400&auto=format", color: "from-blue-600 to-blue-800" },
  { label: "Swimming", icon: "🏊", img: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=400&auto=format", color: "from-cyan-600 to-cyan-800" },
  { label: "Tennis", icon: "🎾", img: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=400&auto=format", color: "from-yellow-500 to-orange-600" },
  { label: "Basketball", icon: "🏀", img: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&auto=format", color: "from-orange-600 to-red-700" },
];

const REVIEWS = [
  { name: "Arif Hossain", area: "Mirpur, Dhaka", sport: "Football", text: "Found an amazing turf near my house in less than 2 minutes. The booking process is super smooth and the price is clearly shown. No hidden charges at all.", stars: 5, initial: "A" },
  { name: "Nusrat Jahan", area: "Dhanmondi, Dhaka", sport: "Badminton", text: "I use SportNest every week to book our badminton court. The slots are always accurate and I can see exactly what's available. Love that I can cancel if plans change.", stars: 5, initial: "N" },
  { name: "Rakib Khan", area: "Gulshan, Dhaka", sport: "Swimming", text: "Booked the Olympic Swim Hub for our school team. The venue was exactly as described and the management was professional. Will definitely use SportNest again.", stars: 4, initial: "R" },
  { name: "Sumaiya Ahmed", area: "Uttara, Dhaka", sport: "Tennis", text: "Finally a platform that actually shows real availability. I've tried other apps but they showed outdated slots. SportNest was accurate and the venue was great.", stars: 5, initial: "S" },
];

const STATS = [
  { value: "20+", label: "Venues Available", icon: MapPin },
  { value: "5", label: "Sports Covered", icon: Dumbbell },
  { value: "500+", label: "Bookings Made", icon: Trophy },
  { value: "4.8★", label: "Average Rating", icon: Star },
];

const WHY_ITEMS = [
  { icon: CheckCircle, title: "Instant Confirmation", desc: "Your booking is confirmed the moment you submit. No waiting, no phone calls." },
  { icon: Clock, title: "Real-time Availability", desc: "Slots update live so you always see what's actually free, not what was free yesterday." },
  { icon: Users, title: "Any Group Size", desc: "Whether it's a solo swim or an 11-a-side football match, we have venues for every team." },
  { icon: PhoneCall, title: "Venue Support", desc: "Every listed venue has been verified. Contact them directly through the platform if needed." },
  { icon: Waves, title: "Easy Cancellation", desc: "Plans changed? Cancel anytime from your bookings dashboard in a single click." },
  { icon: Star, title: "Trusted by Players", desc: "Hundreds of players in Dhaka already use SportNest every week for their regular sessions." },
];

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchText, setSearchText] = useState("");

  // fetch top 6 facilities to show on homepage
  const { data: allFacilities, isLoading } = useGetFacilities({});
  const featuredFacilities = allFacilities ? allFacilities.slice(0, 6) : [];

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (searchText.trim()) {
      setLocation(`/facilities?search=${encodeURIComponent(searchText.trim())}`);
    } else {
      setLocation("/facilities");
    }
  }

  return (
    <Layout>
      {/* ---- HERO ---- */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=2000"
            alt="sports"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-slate-950/30" />
        </div>

        <div className="container mx-auto px-4 relative z-10 py-24">
          <div className="max-w-2xl">
            <Badge className="mb-5 bg-emerald-500/20 text-emerald-300 border-emerald-500/30 text-sm px-3 py-1">
              Dhaka's #1 Sports Booking Platform
            </Badge>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight mb-6">
              Your Game.<br />
              <span className="text-emerald-400">Your Time.</span><br />
              Booked Instantly.
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
              Find and reserve football turfs, badminton courts, swimming pools, tennis and basketball courts — all across Dhaka, in seconds.
            </p>

            <form onSubmit={handleSearch} className="flex gap-2 mb-8 max-w-lg">
              <input
                type="text"
                value={searchText}
                onChange={e => setSearchText(e.target.value)}
                placeholder="Search by venue name..."
                className="flex-1 h-12 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 px-4 focus:outline-none focus:ring-2 focus:ring-emerald-400 backdrop-blur-sm"
              />
              <Button type="submit" className="h-12 px-6 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl">
                Search
              </Button>
            </form>

            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 px-7 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl">
                <Link href="/facilities">Browse All Venues <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12 px-7 rounded-xl border-white/30 text-white hover:bg-white/10">
                <Link href="/register">Join Free</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* floating stats strip */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-t-2xl divide-x divide-white/10">
              {STATS.map(({ value, label, icon: Icon }) => (
                <div key={label} className="flex items-center gap-3 px-6 py-4">
                  <Icon className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <p className="text-xl font-bold text-white">{value}</p>
                    <p className="text-xs text-slate-400">{label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---- SPORT CATEGORIES ---- */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Browse by Sport</h2>
              <p className="text-slate-500 mt-1 text-sm">Pick your game and find the right venue</p>
            </div>
            <Link href="/facilities">
              <Button variant="ghost" className="text-emerald-600 font-medium gap-1 hidden md:flex">
                See all <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {SPORT_TYPES.map((sport) => (
              <Link key={sport.label} href={`/facilities?type=${sport.label}`}>
                <div className="group relative h-36 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition-shadow">
                  <img
                    src={sport.img}
                    alt={sport.label}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${sport.color} opacity-70`} />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <span className="text-3xl mb-1">{sport.icon}</span>
                    <span className="font-bold text-sm tracking-wide">{sport.label}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---- FEATURED FACILITIES ---- */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Top Venues in Dhaka</h2>
              <p className="text-slate-500 mt-1 text-sm">Most booked sports facilities this week</p>
            </div>
            <Link href="/facilities">
              <Button variant="outline" className="gap-1 border-emerald-200 text-emerald-700 hover:bg-emerald-50 hidden md:flex">
                View all 20+ <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="rounded-2xl bg-slate-100 animate-pulse h-72" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredFacilities.map(facility => (
                <FacilityCard key={facility._id} facility={facility} />
              ))}
            </div>
          )}

          <div className="mt-10 text-center md:hidden">
            <Button asChild variant="outline">
              <Link href="/facilities">View all venues <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ---- HOW IT WORKS ---- */}
      <section className="py-16 bg-slate-950 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">How SportNest Works</h2>
            <p className="text-slate-400 max-w-xl mx-auto">From finding a venue to stepping onto the field — it takes less than 2 minutes.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {/* connecting line (desktop only) */}
            <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-0.5 bg-emerald-500/30 z-0" />
            {[
              { step: "01", title: "Create Account", desc: "Sign up free in 60 seconds with your name and email." },
              { step: "02", title: "Search Venues", desc: "Filter by sport type, location, or price range." },
              { step: "03", title: "Pick a Slot", desc: "Choose date and time from real-time availability." },
              { step: "04", title: "Confirm & Play", desc: "Instant confirmation — just show up and play." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="relative z-10 text-center bg-slate-900 rounded-2xl p-6 border border-slate-800">
                <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white font-extrabold text-lg">
                  {step}
                </div>
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- WHY SPORTNEST ---- */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">Why Use SportNest?</h2>
            <p className="text-slate-500 max-w-lg mx-auto text-sm">We built this platform for players, by players. Here's what makes us different.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_ITEMS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-11 h-11 bg-emerald-50 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-emerald-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- REVIEWS ---- */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">What Players Say</h2>
            <p className="text-slate-500 text-sm">Real feedback from real SportNest users across Dhaka</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {REVIEWS.map((r) => (
              <div key={r.name} className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: r.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  {r.stars < 5 && <Star className="w-4 h-4 text-slate-300" />}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed mb-4">"{r.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-sm">
                    {r.initial}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">{r.name}</p>
                    <p className="text-slate-400 text-xs">{r.area} · {r.sport}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- CTA BANNER ---- */}
      <section className="py-20 bg-emerald-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Ready to book your next game?
          </h2>
          <p className="text-emerald-100 mb-8 text-lg max-w-lg mx-auto">
            Join thousands of players who use SportNest every week. It's free to join — pay only when you book.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="h-13 px-8 bg-white text-emerald-700 hover:bg-slate-100 font-bold text-base rounded-xl">
              <Link href="/facilities">Browse Venues</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-13 px-8 border-white text-white hover:bg-white/10 font-semibold text-base rounded-xl">
              <Link href="/register">Create Free Account</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
