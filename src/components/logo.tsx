import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 4C19.3137 4 22 6.68629 22 10C22 13.3137 19.3137 16 16 16C12.6863 16 10 13.3137 10 10C10 6.68629 12.6863 4 16 4Z" fill="hsl(var(--primary))"/>
        <path d="M22.8995 19.8995C25.6863 17.1127 26.5 13.1127 25 10C23.5 6.8873 20.1127 5.10051 16.8995 5.10051C13.6863 5.10051 10.5 6.8873 9 10C7.5 13.1127 8.31371 17.1127 11.1005 19.8995C12.8732 21.6722 16 26 16 26C16 26 19.1268 21.6722 20.8995 19.8995L22.8995 19.8995Z" fill="hsl(var(--primary))" fill-opacity="0.5"/>
        <path d="M16 14C20.4183 14 24 17.5817 24 22C24 26.4183 20.4183 28 16 28C11.5817 28 8 26.4183 8 22C8 17.5817 11.5817 14 16 14Z" fill="hsl(var(--accent))"/>
        <path d="M16 14C20.4183 14 24 17.5817 24 22C24 23.9534 22.7758 25.6669 20.8284 26.8284C19.5393 27.6833 17.8839 28 16 28C11.5817 28 8 26.4183 8 22C8 17.5817 11.5817 14 16 14Z" fill="hsl(var(--primary))"/>
      </svg>
      <span className="font-headline text-xl font-bold tracking-tight text-primary">Mama Care</span>
    </div>
  );
}
