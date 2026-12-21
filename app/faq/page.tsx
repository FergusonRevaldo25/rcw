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
    a: "A Starter site usually takes 1–2 weeks, a Business site 2–4 weeks, and a booking or shop project around 4–6 weeks. The clock starts once we have your deposit and the information we need. A larger or unusual project may take longer, and your quote will say so.",
  },
  {
    q: "Do I need to know anything technical?",
    a: "No. Tell us what you want customers to be able to do. We explain the choices in everyday language, set up the website, and walk you through it after launch.",
  },
  {
    q: "What if my budget is tight?",
    a: "Choose the closest starting package on the home page or Services page. We can also discuss a smaller scope. The package price is a starting point, and your written quote confirms the full price and exactly what it includes before you commit.",
  },
  {
    q: "Is the price I pay a one-time cost?",
    a: "The build price is a once-off payment. For standard projects, it is split into 50% after you approve the written quote and 50% after you review the finished site, before it goes live. Your quote lists any different milestones for a larger project.",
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
