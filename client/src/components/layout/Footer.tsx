import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 bg-primary rounded-md flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">S</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-white">SportNest</span>
            </Link>
            <p className="text-sm text-slate-400">
              The premier platform for booking sports facilities across Dhaka. Game on.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Explore</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/facilities?type=Football" className="hover:text-primary transition-colors">Football</Link></li>
              <li><Link href="/facilities?type=Badminton" className="hover:text-primary transition-colors">Badminton</Link></li>
              <li><Link href="/facilities?type=Swimming" className="hover:text-primary transition-colors">Swimming</Link></li>
              <li><Link href="/facilities?type=Tennis" className="hover:text-primary transition-colors">Tennis</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Partners</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/add-facility" className="hover:text-primary transition-colors">List Your Facility</Link></li>
              <li><Link href="/manage" className="hover:text-primary transition-colors">Partner Dashboard</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-800 text-sm text-slate-400 text-center">
          © {new Date().getFullYear()} SportNest. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
