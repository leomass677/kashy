const features = [
  [
    "Bring your banks together",
    "Link supported Nigerian banks and see every balance beside your Kashy wallet.",
  ],
  [
    "Send and split money",
    "Pay from your own NUBAN and split shared bills to the exact kobo.",
  ],
  [
    "See where your naira goes",
    "Category budgets and a 7-day digest show what you spent and on what.",
  ],
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="mx-auto md:px-5 py-24 md:px-10 bg-[#F4F6F6] text-[#12271a] [[data-theme=dark]_&]:bg-[#283522] [[data-theme=dark]_&]:text-[#f1f5ec]"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto mb-12 max-w-2xl md:text-center">
          <h2 className="font-heading text-4xl font-medium tracking-tight text-balance md:text-5xl">
            Less juggling, more clarity.
          </h2>
          <p className="mt-4 text-pretty opacity-70">
            Bring your wallet, banks and shared expenses together without giving
            up control of your data.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {features.map(([title, copy]) => (
            <article
              key={title}
              className="bg-[#eef3e0] [[data-theme=dark]_&]:bg-white/5 shadow-2xs hover:shadow-sm cursor-pointer transition-all duration-150 ease-in p-6 md:p-7 py-10 leading-10"
            >
              <h3 className="font-heading text-[32px] font-semibold">
                {title}
              </h3>
              <p className="mt-4 text-sm leading-6 opacity-70">{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
