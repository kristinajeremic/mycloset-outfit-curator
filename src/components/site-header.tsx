import { useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { LogOut, Menu, UserRound } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/wardrobe", label: "My Wardrobe" },
  { to: "/add-item", label: "Add Item" },
  { to: "/outfits", label: "My Outfits" },
] as const;

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  return LINKS.map((link) => (
    <Link
      key={link.to}
      to={link.to}
      {...(onNavigate ? { onClick: onNavigate } : {})}
      activeOptions={{ exact: link.to === "/", includeSearch: false }}
      className="inline-flex min-h-11 items-center text-lg underline-offset-8 hover:underline lg:text-sm"
      activeProps={{ className: "underline decoration-sand decoration-2" }}
    >
      {link.label}
    </Link>
  ));
}

function AccountControls({ onNavigate }: { onNavigate?: () => void }) {
  const { session, loading } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const click = onNavigate ? { onClick: onNavigate } : {};

  if (!session) {
    return (
      <>
        <Button asChild variant="ghost" className={loading ? "invisible" : ""}>
          <Link to="/login" {...click}>
            Login
          </Link>
        </Button>
        <Button asChild className={loading ? "invisible" : ""}>
          <Link to="/register" {...click}>
            Register
          </Link>
        </Button>
      </>
    );
  }

  const logOut = async () => {
    onNavigate?.();
    await queryClient.cancelQueries();
    // Leave the private pages first, so their guard doesn't redirect to the login page.
    await navigate({ to: "/", replace: true });
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error("We couldn't log you out. Please try again.");
      return;
    }
    queryClient.clear();
  };

  const name = session.user.email ?? "My account";
  return (
    <>
      <Button asChild variant="ghost" className="px-4">
        <Link to="/account" aria-label={`Manage account for ${name}`} {...click}>
          <UserRound aria-hidden="true" />
          <span className="max-w-36 truncate">{name}</span>
        </Link>
      </Button>
      <Button variant="outline" onClick={() => void logOut()}>
        <LogOut aria-hidden="true" />
        Logout
      </Button>
    </>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          <NavLinks />
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <AccountControls />
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
              <Menu className="size-6!" aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent aria-describedby={undefined} className="flex flex-col gap-8">
            <SheetTitle className="font-display text-2xl font-medium">Menu</SheetTitle>
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              <NavLinks onNavigate={close} />
            </nav>
            <div className="flex flex-col gap-3 border-t pt-6">
              <AccountControls onNavigate={close} />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
