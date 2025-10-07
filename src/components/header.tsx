import { Briefcase } from 'lucide-react';

export function Header() {
  return (
    <header className="flex items-center justify-center py-6 px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-primary/10 rounded-full border-2 border-primary/20">
           <Briefcase className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-headline">
          Sales Run Hustle
        </h1>
      </div>
    </header>
  );
}
