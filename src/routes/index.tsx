import { createFileRoute, Link } from "@tanstack/react-router";

import editorial from "@/assets/editorial.jpg.asset.json";
import flatlay from "@/assets/flatlay.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/")({
  head: () =>
    pageMeta(
      "Your Digital Wardrobe",
      "Organize your wardrobe, discover new combinations and make getting dressed effortless.",
    ),
  component: Home,
});

const FEATURES = [
  {
    title: "Every piece in one place",
    text: "Add a photo with the brand, color, size and season, plus notes on fit or care.",
  },
  {
    title: "Find it in seconds",
    text: "Search by name, or narrow your wardrobe by category and season.",
  },
  {
    title: "Yours alone",
    text: "Your clothes, photos and outfits are only visible when you log in.",
  },
];

function Home() {
  const { session } = useAuth();

  return (
    <>
      <section className="relative isolate flex flex-col md:min-h-[min(46rem,calc(100svh_-_5rem))] md:justify-center">
        <img
          src={hero.url}
          alt="Ivory blouse, trench coat, knit and satin dress on a bronze clothing rail"
          width={1792}
          height={1008}
          fetchPriority="high"
          className="order-last aspect-4/3 w-full object-cover object-[85%_50%] md:absolute md:inset-0 md:-z-10 md:aspect-auto md:h-full md:object-right"
        />
        <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 md:py-20">
          <div className="md:max-w-[46%]">
            <h1 className="text-5xl leading-[1.05] sm:text-6xl lg:text-7xl xl:text-8xl">
              Your Style. <em className="block font-normal">Your Space.</em>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed">
              Organize your wardrobe, discover new combinations and make getting dressed effortless.
            </p>
            <Button asChild size="lg" className="mt-8">
              <Link to={session ? "/wardrobe" : "/register"}>Get Started</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-[5fr_6fr] md:items-center md:gap-20 md:py-32">
        <img
          src={editorial.url}
          alt="Woman in an ivory silk shirt adjusting her cuff"
          width={1104}
          height={1472}
          loading="lazy"
          className="aspect-3/4 w-full rounded-2xl object-cover shadow-soft"
        />
        <div>
          <h2 className="text-4xl leading-tight lg:text-5xl">Know what you own. Wear it more.</h2>
          <dl className="mt-10 divide-y border-y">
            {FEATURES.map((feature) => (
              <div key={feature.title} className="py-7">
                <dt className="font-display text-2xl">{feature.title}</dt>
                <dd className="mt-2 max-w-md leading-relaxed text-muted-foreground">
                  {feature.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto grid max-w-7xl md:grid-cols-2 md:items-stretch">
          <div className="flex flex-col items-start justify-center px-5 py-16 sm:px-8 md:py-28">
            <h2 className="text-4xl leading-tight lg:text-5xl">Put the look together</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed">
              Choose pieces from your wardrobe, name the outfit and keep it for the next time you
              need it.
            </p>
            <Button asChild size="lg" className="mt-8">
              <Link to="/outfits">Create an outfit</Link>
            </Button>
          </div>
          <img
            src={flatlay.url}
            alt="Outfit of an oat sweater, mocha skirt, loafers, scarf and gold earrings"
            width={1152}
            height={1440}
            loading="lazy"
            className="aspect-square h-full w-full object-cover"
          />
        </div>
      </section>
    </>
  );
}
