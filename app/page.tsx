import Hero from "@/components/home/Hero";
import Story from "@/components/home/Story";
import ThaliRoom from "@/components/home/ThaliRoom";
import Unlimited from "@/components/home/Unlimited";
import TodayMenu from "@/components/home/TodayMenu";
import Dietary from "@/components/home/Dietary";
import Craft from "@/components/home/Craft";
import Locations from "@/components/home/Locations";
import Visit from "@/components/home/Visit";

// One evening, room by room: the otlo, the chowk, the thali, the refills, the day's board,
// the rooms themselves, the two doors, and the way out.
export default function Home() {
  return (
    <>
      <Hero />
      <Story />
      <ThaliRoom />
      <Unlimited />
      <section id="today" className="lime wrap py-[var(--room)]" aria-labelledby="today-title">
        <TodayMenu />
      </section>
      <Dietary />
      <Craft />
      <Locations />
      <Visit />
    </>
  );
}
