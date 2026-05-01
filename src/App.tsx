import { useEffect, useRef } from 'react';
import { animate } from 'animejs';
import { CursorTrail } from './components/CursorTrail';
import { Nav } from './sections/Nav';
import { Hero } from './sections/Hero';
import { Pitch } from './sections/Pitch';
import { UseCases } from './sections/UseCases';
import { Features } from './sections/Features';
import { Stack } from './sections/Stack';
import { AppPreview } from './sections/AppPreview';
import { FeedTheDragon } from './sections/FeedTheDragon';
import { Team } from './sections/Team';
import { BuiltAt } from './sections/BuiltAt';
import { FinalCTA } from './sections/FinalCTA';
import { useScrollReveal } from './hooks/useScrollReveal';

function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  useScrollReveal(rootRef);

  // Subtle ambient gold-glow pulse on every `.gold-glow` element.
  useEffect(() => {
    if (!rootRef.current) return;
    const els = rootRef.current.querySelectorAll<HTMLElement>('.gold-glow');
    if (!els.length) return;
    const handle = animate(els, {
      filter: [
        'drop-shadow(0 0 0px rgba(201,169,107,0))',
        'drop-shadow(0 0 8px rgba(201,169,107,0.45))',
        'drop-shadow(0 0 0px rgba(201,169,107,0))',
      ],
      duration: 5400,
      easing: 'easeInOutSine',
      loop: true,
    });
    return () => {
      handle.pause();
    };
  }, []);

  return (
    <div ref={rootRef}>
      <CursorTrail />
      <Nav />
      <main>
        <Hero />
        <Pitch />
        <UseCases />
        <Features />
        <Stack />
        <AppPreview />
        <FeedTheDragon />
        <Team />
        <BuiltAt />
        <FinalCTA />
      </main>
    </div>
  );
}

export default App;
