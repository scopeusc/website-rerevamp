import Image from "next/image";
import { Countdown } from "@/components/Countdown";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HeroActions } from "@/components/HeroActions";
import { LogoMarquee } from "@/components/LogoMarquee";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WaveBackdrop, WaveLayer } from "@/components/WaveBackdrop";
import {
  boardMembers,
  cohortPhotos,
  partnerLogoSlots,
  premierSponsor,
  site,
  socialWeek,
  topics,
} from "@/lib/content";
import { isApplicationsOpen } from "@/lib/applications";

export const dynamic = "force-dynamic";

function SectionKicker({ children }: { children: React.ReactNode }) {
  return <p className="kicker">{children}</p>;
}

export default function Home() {
  const applicationsOpen = isApplicationsOpen();

  return (
    <div className="relative flex min-h-full flex-col">
      <div className="relative z-10 flex min-h-full flex-col">
        <SiteHeader applicationsOpen={applicationsOpen} />
        <main className="flex-1">
          <WaveLayer>
            <WaveBackdrop
              top={{ base: "20%", sm: "10%", md: "10%", lg: "10%", xl: "10%" }}
              centerX={{ base: "40%", sm: "40%", md: "40%", lg: "40%", xl: "40%" }}
              width={{ base: "200%", sm: "180%", md: "180%", lg: "180%", xl: "180%" }}
              parallax={0.15}
              priority
            />
            <section className="relative z-10">
              <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:px-8 md:py-24">
              <div className="max-w-xl">
                <p className="mb-5 text-sm font-medium text-muted">
                  Build and learn cool things with great people.
                </p>
                <h1 className="font-hero text-[18vw] leading-[0.78] tracking-[-0.07em] uppercase md:text-[7.5rem]">
                  Join
                  <br />
                  Scope
                </h1>
                <p className="mt-6 max-w-md text-xl leading-[1.42] text-mist">
                  A computer science community for learning new things, building
                  together, and finding your people at USC.
                </p>
                <HeroActions initialOpen={applicationsOpen} />
                <div className="mt-10">
                  <Countdown initialOpen={applicationsOpen} />
                </div>
              </div>
              <div className="hero-infinity relative z-10 mx-auto aspect-square w-full max-w-[520px] -mb-40 md:mb-0">
                <Image
                  src="/images/infinity-purple.png"
                  alt="Scope metallic infinity mark"
                  fill
                  priority
                  sizes="520px"
                  className="object-contain mix-blend-screen"
                />
              </div>
            </div>
          </section>
          </WaveLayer>

        <WaveLayer>
          <WaveBackdrop
            centerY={{ base: "100%", sm: "100%", md: "100%", lg: "160%", xl: "160%" }}
            centerX={{ base: "-10vw", sm: "0", md: "0", lg: "0", xl: "0" }}
            rotate="90deg"
            height={{ base: "150vw", sm: "100vw", md: "100vw", lg: "80vw", xl: "80vw" }}
            parallax={0.15}
          />
          <section id="catalyst" className="relative z-10 mx-auto max-w-[1200px] px-5 py-20 md:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="lg:order-2">
              <SectionKicker>Catalyst</SectionKicker>
              <h2 className="headline mt-4 text-5xl md:text-6xl">
                BUILD A CAREER IN TECH
              </h2>
            </div>
            <div className="lg:order-1">
              <p className="text-xl leading-[1.42] text-mist">
                We want our members to feel confident taking the next step in
                their careers. Through Catalyst, you will get hands-on support
                throughout the recruiting process, from strengthening your
                application to preparing for interviews, while learning from
                other Scope members who have been through it themselves.
              </p>
              <p className="kicker mt-8">Opportunities</p>
              <p className="mt-3 text-sm font-semibold leading-6">
                Resume Reviews · Mock Interviews · Recruiting Support · Career
                Workshops · Tech Talks
              </p>
            </div>
          </div>
        </section>

        <section id="social" className="relative z-10 mx-auto max-w-[1200px] px-5 py-20 md:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionKicker>Social</SectionKicker>
              <h2 className="headline mt-4 text-5xl md:text-6xl">
                FIND YOUR PEOPLE
              </h2>
            </div>
            <div>
              <p className="text-xl leading-[1.42] text-mist">
                Retreats, side quests, and the kind of weekly rituals that turn
                classmates into your people.
              </p>
              <p className="mt-6 text-xl leading-[1.42] text-mist">
                We believe that getting to know the people you build with is
                just as important as the building itself. Throughout the
                semester, we host weekly socials so you all can spend time
                together outside of projects, get to know other members, and
                become part of the Scope community.
              </p>
              <p className="kicker mt-8">Our events</p>
              <p className="mt-3 text-sm font-semibold leading-6">
                {socialWeek.join(" · ")}
              </p>
            </div>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {cohortPhotos.map((photo) => (
              <div
                key={photo.src}
                className="panel relative aspect-[3/2] min-h-56 overflow-hidden rounded-[28px]"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>
        </WaveLayer>

        <section id="curriculum" className="mx-auto max-w-[1200px] px-5 py-20 md:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionKicker>Curriculum</SectionKicker>
              <h2 className="headline mt-4 text-5xl md:text-6xl">
                LEARN WHAT’S NEXT
              </h2>
            </div>
            <div>
              <p className="text-xl leading-[1.42] text-mist">
                At Scope, we are always learning; so rather than focus on skills
                that are taught in USC’s core curriculum classes, you will learn
                a new technology or framework that is valuable in the tech
                industry right now. As a member, you will spend the first half of
                the semester learning about the curriculum topic through fun
                mini-projects, and the second half of the semester building
                something cool with your newfound skills.
              </p>
              <p className="kicker mt-8">Past topics include:</p>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {topics.map((topic) => (
                  <div
                    key={topic.name}
                    className="panel flex min-w-0 items-center gap-2 rounded-2xl px-3 py-4 text-base font-bold tracking-[-0.03em]"
                  >
                    <img
                      src={topic.logo}
                      alt=""
                      className={`h-6 w-6 shrink-0 object-contain${
                        "invert" in topic && topic.invert
                          ? " brightness-0 invert"
                          : ""
                      }`}
                    />
                    <span className="min-w-0 leading-tight">{topic.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <WaveLayer>
            <WaveBackdrop
              className="md:hidden"
              centerY={{ base: "100%", sm: "100%", md: "100%", lg: "140%", xl: "140%" }}
              centerX={{ base: "100%", sm: "100%", md: "100%", lg: "100%", xl: "100%" }}
              rotate="-90deg"
              height={{ base: "150vw", sm: "100vw", md: "100vw", lg: "80vw", xl: "80vw" }}
              parallax={0.28}
            />
        <section id="board" className="relative z-10 mx-auto max-w-[1200px] px-5 py-20 md:px-8">
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionKicker>The board</SectionKicker>
              <h2 className="headline mt-4 max-w-xl text-5xl md:text-6xl">
                MEET THE PEOPLE BEHIND SCOPE
              </h2>
            </div>
            <div className="relative hidden h-24 w-40 md:block">
              <Image
                src="/images/infinity-chrome.webp"
                alt=""
                fill
                sizes="160px"
                className="object-contain mix-blend-screen"
              />
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {boardMembers.map((member) => (
              <article
                key={member.name}
                className="panel grid grid-cols-[112px_1fr] overflow-hidden rounded-[24px] md:grid-cols-[140px_1fr]"
              >
                <div className="relative min-h-36 overflow-hidden">
                  <div
                    className="absolute"
                    style={{
                      width: `${member.zoom * 100}%`,
                      height: `${member.zoom * 100}%`,
                      left: `${member.focusX * (1 - member.zoom)}%`,
                      top: `${member.focusY * (1 - member.zoom)}%`,
                    }}
                  >
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      quality={90}
                      sizes={`(min-width: 768px) ${Math.round(140 * member.zoom)}px, ${Math.round(112 * member.zoom)}px`}
                      className="object-cover"
                      style={{
                        objectPosition: `${member.focusX}% ${member.focusY}%`,
                      }}
                    />
                  </div>
                </div>
                <div className="flex flex-col justify-center p-5">
                  <h3 className="text-2xl font-black tracking-[-0.04em]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        </WaveLayer>

        <section id="faq" className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
          <SectionKicker>Frequently asked questions</SectionKicker>
          <h2 className="headline mt-4 text-5xl md:text-6xl">
            WHAT YOU SHOULD KNOW
          </h2>
          <p className="mt-4 mb-8 text-xl leading-[1.42] text-mist">
            Everything you’re probably wondering about the club.
          </p>
          <FaqAccordion />
        </section>

        <section id="sponsor" className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
          <SectionKicker>Sponsors</SectionKicker>
          <h2 className="headline mt-4 max-w-3xl text-5xl md:text-6xl">
            OUR INDUSTRY PARTNERS
          </h2>
          <p className="mt-4 max-w-2xl text-xl leading-[1.42] text-mist">
            Companies sponsoring Scope and working with our members.
          </p>

          <article className="panel mt-10 overflow-hidden rounded-[32px] p-6 md:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-[0.7fr_1.3fr]">
              <div>
                <p className="kicker">{premierSponsor.role}</p>
                <img
                  src={premierSponsor.logo}
                  alt={premierSponsor.name}
                  className="mt-4 h-auto w-full max-w-sm"
                />
              </div>
              <p className="text-xl leading-[1.42] text-mist">
                {premierSponsor.body}
              </p>
            </div>
          </article>

          <p className="kicker mt-12">Current & Past Sponsors</p>
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
            {partnerLogoSlots.map((partner) => (
              <div
                key={partner.name}
                className="panel relative aspect-[5/3] w-full overflow-hidden rounded-2xl"
              >
                <Image
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  fill
                  sizes="(min-width: 768px) 280px, 50vw"
                  className="object-contain p-4 mix-blend-lighten"
                />
              </div>
            ))}
          </div>
          <p className="mt-12 max-w-2xl text-xl leading-[1.42] text-mist">
            Interested in sponsoring Scope? Reach out to us at{" "}
            <a
              href={`mailto:${site.email}`}
              className="underline underline-offset-4 hover:text-white"
            >
              {site.email}
            </a>
            .
          </p>
        </section>

        <WaveLayer>
          <WaveBackdrop
            top={{ base: "10%", sm: "10%", md: "10%", lg: "10%", xl: "10%" }}
            left={{ base: "-40vw", sm: "-40vw", md: "-40vw", lg: "-40vw", xl: "-40vw" }}
            width={{ base: "140vw", sm: "140vw", md: "140vw", lg: "140vw", xl: "140vw" }}
            parallax={0.1}
          />
        <section id="alumni" className="relative z-10 py-16">
          <div className="mx-auto max-w-[1200px] px-5 md:px-8">
            <div className="mb-8 flex items-center gap-3">
              <SectionKicker>Alumni network</SectionKicker>
            </div>
            <h2 className="headline max-w-3xl text-5xl md:text-6xl">
              WHERE SCOPE CAN TAKE YOU
            </h2>
            <p className="mt-4 mb-10 max-w-2xl text-xl leading-[1.42] text-mist">
              Scope alumni take the energy with them into teams, products, and
              companies like...
            </p>
          </div>
          <LogoMarquee />
        </section>
        </WaveLayer>
      </main>
      <SiteFooter />
      </div>
    </div>
  );
}
