import Image from "next/image";

export const metadata = {
  title: "About",
  description:
    "Andy O'Dore – Lead Product Designer at Atlassian. Product designer and all-around nice guy. Philly area.",
};

const aboutData = {
  name: "Andy O'Dore",
  role: "Lead Product Designer at Atlassian",
  location: "Philadelphia area",
  bioParagraphs: [
    "I'm Andy O'Dore, a product designer and all-around nice guy who proves you can lead with kindness and still drive serious results. I bring grit, vision, and relentless curiosity to every challenge – taking ownership, pushing work across the finish line, and delivering impact where it matters most: the business.",
    "Currently, I'm a Lead Product Designer at Atlassian, where I help shape how we communicate with users across every channel. My team designs growth experiments and builds frameworks that ensure the right messages reach the right users – driving business value without compromising user experience.",
    "Before this, I led design at Instacart and Meta, building marketing platforms, internal tools, and scalable systems that supported both rapid growth and operational excellence. Earlier in my career, I built and led the product design team at Curalate and figured out how to go fast and clean up after myself – cutting my teeth in startup and agency environments.",
    "I'm drawn to roles where design drives strategy, where mentoring teams matters, and where messy, ambiguous problems sit at the heart of the work. That's where I do my best work.",
    "Outside of work, I live in the suburbs of Philly with my wife and three daughters. I'm into long runs, homemade pizza, and dad jokes – whether or not anyone's laughing (though honestly, it'd be pretty cool if someone did).",
    "Always happy to chat, talk shop, collaborate – or debate the state of Philly sports.",
  ],
  email: "aodore@gmail.com",
  links: [] as { label: string; href: string }[],
  photo: "https://unavatar.io/twitter/andyodore", // Pulls profile pic from x.com/andyodore; or use local /about/photo.jpg
};

export default function AboutPage() {
  return (
    <main className="min-h-screen px-6 pt-16 pb-8">
      <div className="max-w-4xl mx-auto">
        <p className="font-mono text-label text-text-muted uppercase tracking-wider mb-2">
          /about
        </p>
        <h1 className="font-display text-display-lg font-semibold tracking-tight mb-12">
          About
        </h1>

        <div className="panel rounded-lg overflow-hidden border border-surface-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            <div className="relative flex items-center justify-center aspect-square md:aspect-auto md:min-h-[280px] bg-surface-muted border-b md:border-b-0 md:border-r border-surface-border text-[rgba(22,22,22,1)]">
              {aboutData.photo ? (
                <Image
                  src={aboutData.photo}
                  alt=""
                  width={400}
                  height={400}
                  className="w-auto h-auto max-w-full max-h-full"
                  priority
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center font-mono text-xs text-text-muted uppercase tracking-wider">
                  Photo
                </div>
              )}
            </div>
            <div className="md:col-span-2 p-6 md:p-8">
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-sm mb-6">
                <div>
                  <dt className="text-text-muted uppercase tracking-wider text-xs mb-0.5">
                    Role
                  </dt>
                  <dd className="text-text">{aboutData.role}</dd>
                </div>
                <div>
                  <dt className="text-text-muted uppercase tracking-wider text-xs mb-0.5">
                    Location
                  </dt>
                  <dd className="text-text">{aboutData.location}</dd>
                </div>
              </dl>
              <h2 className="font-display text-xl font-semibold mb-3 sr-only">
                {aboutData.name}
              </h2>
              <div className="space-y-4">
                {aboutData.bioParagraphs.map((paragraph, i) => (
                  <p key={i} className="text-text-muted leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-surface-border">
                <p className="font-mono text-xs text-text-muted uppercase tracking-wider mb-3">
                  Contact
                </p>
                <a
                  href={`mailto:${aboutData.email}`}
                  className="text-accent hover:text-accent-muted font-mono text-sm focus-ring rounded"
                >
                  Say hello – {aboutData.email}
                </a>
                {aboutData.links && aboutData.links.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-4">
                    {aboutData.links.map(({ label, href }) => (
                      <li key={label}>
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-sm text-accent hover:text-accent-muted focus-ring rounded"
                        >
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
