import { PageReady } from "@/components/motion/PageReady";
import { Contact } from "@/components/sections/Contact";
import { CtaBand } from "@/components/sections/CtaBand";
import { Demos } from "@/components/sections/Demos";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { IntroVideo } from "@/components/sections/IntroVideo";
import { Problems } from "@/components/sections/Problems";
import { Process } from "@/components/sections/Process";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { About, Why } from "@/components/sections/WhyAbout";

/**
 * Order, for a LinkedIn visitor deciding in under a minute:
 * what & for whom → 40s intro → their problem → proof they can try → what to buy → evidence →
 * how it works → why trust me → who I am → objections → contact.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <IntroVideo />
      <Problems />
      <Demos />
      <Services />
      <Projects />
      <CtaBand title="Losing leads to slow replies or missed calls?" sub="Tell me how customers reach you today. You'll get honest thoughts on whether AI is the right fix, even if it isn't." cta="Let's fix it" />
      <Process />
      <Why />
      <About />
      <Faq />
      <Contact />
      <PageReady />
    </>
  );
}
