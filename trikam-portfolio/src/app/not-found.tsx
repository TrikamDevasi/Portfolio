import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background text-foreground px-6">
      <div className="text-center space-y-4">
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-primary block">
          ERROR // 404
        </span>
        <h1 className="text-5xl font-tight font-extrabold">Page Not Found</h1>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          The requested route does not exist in TRIKAM.DEV.
        </p>
        <Link href="/" className="btn-primary inline-flex">
          Return to Home
        </Link>
      </div>
    </div>
  );
}
