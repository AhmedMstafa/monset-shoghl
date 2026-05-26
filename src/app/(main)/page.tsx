import { Button } from '@/components/ui/button';
import dictionary from '@/dictionaries/ar.json';

export default function Home() {
  const t = dictionary.mainPage;

  return (
    <main>
      <h1>{t.greeting}</h1>
      <Button className="text-accent bg-primary">{t.testButton}</Button>
    </main>
  );
}
