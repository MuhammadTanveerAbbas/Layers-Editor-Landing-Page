export default function Manifesto() {
    return (
        <section className="border-y border-white/10 py-16 sm:py-24">
            <div className="container">
                <div className="mx-auto max-w-4xl text-center">
                    <h2 className="text-3xl font-medium text-balance sm:text-5xl md:text-6xl lg:text-7xl">
                        Less clicking.{" "}
                        <span className="text-lime-400">More making.</span>
                    </h2>
                    <p className="mx-auto mt-6 max-w-xl text-base text-white/60 text-pretty sm:mt-8 sm:text-lg">
                        Layers is built around the moment between an idea and
                        the screen. No modes to memorize, no panels to hunt
                        through, no reason for the work to get stuck.
                    </p>
                </div>
            </div>
        </section>
    );
}
