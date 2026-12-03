import Thali from "./Thali";

/** The centre of the house: the thali under the lantern, dish by dish. */
export default function ThaliRoom() {
  return (
    <section id="thali" className="wood lantern-light relative overflow-hidden" aria-labelledby="thali-title">
      <div className="frieze text-brass/60" aria-hidden />
      <div className="wrap py-[var(--room)]">
        <div className="mb-12 flex flex-col gap-5 lg:mb-4 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="thali-title" className="display text-[clamp(2.4rem,5vw,4.6rem)]">
            Everything on one plate.
            <span className="gu mt-2 block text-[0.85em] leading-[1.3] text-brass-hi" lang="gu">
              ગુજરાતની થાળી
            </span>
          </h2>
          <p className="max-w-sm text-lime/85">
            Most of it changes every day. Touch a dish on the plate, or pick one from the list, to see what it is.
          </p>
        </div>
        <Thali />
      </div>
    </section>
  );
}
