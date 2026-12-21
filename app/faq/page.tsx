import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website Pricing, Timelines, and Support FAQs",
  description:
    "Answers to common questions about pricing, timelines, hosting, and how the RCW website process works.",
  alternates: { canonical: "/faq" },
};

const faqs = [
  {
    q: "How long does a site take?",
    a: "A Quick Link usually takes 2–3 business days, a Mini Profile 3–4 business days, a Launch Card 3–5 days, a Starter site 1–2 weeks, a Business site 2–4 weeks, and a booking or shop project 4–6 weeks. The clock starts once we have your first payment and the information we need. Your quote confirms the timing.",
  },
  {
    q: "Do I need to know anything technical?",
    a: "No. Tell us what you want customers to be able to do. We explain the choices in everyday language, set up the website, and walk you through it after launch.",
  },
  {
    q: "What if my budget is tight?",
    a: "Choose the closest starting package on the home page or Services page. Quick Link starts at R500, Mini Profile at R750, and Launch Card at R1,000. Starter websites begin at R5,000, and you can pay R1,000 to begin then four monthly payments of R1,000. Your written quote confirms the full total, schedule, and inclusions before you commit.",
  },
  {
    q: "Is the price I pay a one-time cost?",
    a: "The build price is a once-off total. Standard projects use 50% to book the work and 50% after you review the finished site, before it goes live. Starter also has an instalment option of R1,000 to begin followed by four monthly payments of R1,000. The site stays live while payments are up to date, and you own it once it is fully paid. The written quote records the agreed plan.",
  },
  {
    q: "What does the R1,000 Starter payment plan include?",
    a: "It pays the R5,000 Starter build total in five R1,000 payments: one to begin and four monthly payments. Domain and hosting are separate. Your site stays live while instalments are up to date. You own the finished site after the final payment.",
  },
  {
    q: "Do I have to pay for my domain every year?",
    a: "Yes. A domain is your website address, like yourbusiness.co.za. It renews yearly and is separate from the build price. We tell you the renewal cost before registering it, and the domain account is in your name.",
  },
  {
    q: "Do you offer support after launch?",
    a: "The first 30 days after launch cover fixes to the agreed website. After that, you can ask for help when you need it. We explain the cost before starting any paid edits or support. There is no required monthly care plan.",
  },
  {
    q: "What do I need to give you?",
    a: "Usually your business details, services and prices, contact information, logo if you have one, and any photos you want used. We help organize the information. Copywriting, photography, or logo design can be added to your quote if needed.",
  },
  {
    q: "What is not included in the build price?",
    a: "Your yearly domain renewal, any paid hosting or booking/payment provider, original copywriting or photography, and features outside the agreed plan may cost extra. Your quote lists these costs before you approve the project.",
  },
  {
    q: "Can I edit the website myself?",
    a: "That depends on the site and how often you need to change things. We can include an editing dashboard where it makes sense, or you can ask us to make updates. We explain any extra cost in the quote first.",
  },
];

export default function FaqPage() {
  return (
    <section className="container-page py-20 max-w-2xl">
      <h1 className="text-4xl font-bold mb-10">FAQ</h1>
      <div className="divide-y divide-black/10">
        {faqs.map((item) => (
          <div key={item.q} className="py-6">
            <h2 className="font-semibold mb-2">{item.q}</h2>
            <p className="text-sm text-[var(--color-muted)]">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
