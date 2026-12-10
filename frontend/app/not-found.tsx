import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center p-6 bg-background text-center">
      <div className="p-4 rounded-full bg-secondary border border-border text-primary mb-4">
        <Compass className="h-9 w-9" />
      </div>
      <h1 className="font-display text-4xl font-semibold text-foreground">404</h1>
      <h2 className="text-lg font-semibold text-foreground mt-2">Page Not Found</h2>
      <p className="text-xs text-muted-foreground max-w-sm mt-1">
        The requested route does not exist or has moved in NutriChat V2.
      </p>
      <div className="flex gap-3 mt-6">
        <Link href="/">
          <Button variant="outline" size="sm">Home</Button>
        </Link>
        <Link href="/dashboard?demo=1">
          <Button size="sm">Open Live Demo</Button>
        </Link>
      </div>
    </div>
  );
}
