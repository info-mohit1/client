import { Link } from "wouter";
import { useUser, useClerk, Show } from "@clerk/react";
import { Button } from "@/components/ui/button";
import { LogOut, User as UserIcon, Settings } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

export function Navbar() {
  const { user, isLoaded } = useUser();
  const { signOut } = useClerk();

  const handleLogout = () => {
    signOut({ redirectUrl: basePath || "/" });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 bg-primary rounded-md flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">S</span>
          </div>
          <span className="font-bold text-xl tracking-tight text-foreground">SportNest</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/facilities" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Facilities
          </Link>
          <Show when="signed-in">
            <Link href="/bookings" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              My Bookings
            </Link>
          </Show>
        </nav>

        <div className="flex items-center gap-4">
          <Show when="signed-in">
            {isLoaded && user && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.imageUrl || ""} alt={user.fullName || "User"} />
                      <AvatarFallback>
                        {user.firstName?.[0] || <UserIcon className="h-4 w-4" />}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1 leading-none">
                      {user.fullName && <p className="font-medium text-sm">{user.fullName}</p>}
                      {user.primaryEmailAddress && (
                        <p className="w-[200px] truncate text-xs text-muted-foreground">
                          {user.primaryEmailAddress.emailAddress}
                        </p>
                      )}
                    </div>
                  </div>
                  <DropdownMenuItem asChild>
                    <Link href="/bookings" className="w-full cursor-pointer">My Bookings</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/manage" className="w-full cursor-pointer">
                      <Settings className="mr-2 h-4 w-4" />
                      Manage Facilities
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout} className="text-destructive cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </Show>

          <Show when="signed-out">
            <>
              <Link href="/sign-in" className="text-sm font-medium hover:underline">
                Sign In
              </Link>
              <Button asChild size="sm">
                <Link href="/sign-up">Sign Up</Link>
              </Button>
            </>
          </Show>
        </div>
      </div>
    </header>
  );
}
