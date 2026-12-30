import type { Faq } from "@/lib/course-seo";

export type WebsiteSolution = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  summary: string;
  intro: string[];
  /** Pages or features this kind of site normally needs. */
  featuresTitle: string;
  features: [string, string][];
  prepare: string[];
  faqs: Faq[];
  message: string;
};

// One landing page per kind of website, at /website-design/<slug>.
export const websiteSolutions: WebsiteSolution[] = [
  {
    slug: "online-shop",
    name: "Online shop websites",
    metaTitle: "Online Shop Website Design in Rwanda",
    metaDescription:
      "Get an online shop website in Rwanda with a product catalogue, cart and WhatsApp orders. Built for phones. Ask for a quote on WhatsApp.",
    h1: "Online shop website design in Rwanda",
    summary: "A product catalogue with prices and photos, where customers send their order to your WhatsApp.",
    intro: [
      "Selling from WhatsApp status or Instagram works until customers start asking the same three questions: what do you have, how much is it, and is it still available? An online shop answers them before the chat begins.",
      "We build shops the way many people here already buy: browse on a phone, send the order on WhatsApp, agree on delivery with a person. Shopyacu itself runs this way.",
    ],
    featuresTitle: "What your online shop needs",
    features: [
      ["Products and categories", "Each item has its own page with photos, a price and a description, so it can be shared and found on Google."],
      ["Cart to WhatsApp", "The customer picks several items and sends you one clear order message."],
      ["An admin area", "You add products, change prices and hide items that are out of stock without calling a developer."],
      ["Search", "Shoppers with a specific item in mind can find it without scrolling through everything."],
      ["Delivery and payment information", "Areas you deliver to, how long it takes and how customers pay, stated before they ask."],
    ],
    prepare: ["A list of products with prices", "Clear photos of each product", "Your delivery areas and fees", "How you accept payment"],
    faqs: [
      { q: "Can customers order through WhatsApp?", a: "Yes. The cart turns into a ready-written WhatsApp message with the items and prices, and you confirm the order in the chat." },
      { q: "Can my shop accept Mobile Money online?", a: "You can show your payment details and confirm in the chat from the start. Automatic online payment needs a merchant account with a payment provider, so we check what your business qualifies for and include it in the quote if you want it." },
      { q: "Can I add products myself?", a: "Yes. The shop has an admin area where you add products, photos and prices from a phone or computer." },
      { q: "Do I still need Instagram or TikTok?", a: "Yes, they bring people in. The shop gives them one link where every product and price is easy to find." },
    ],
    message: "Hello Shopyacu, I want an online shop website. I sell: ",
  },
  {
    slug: "business-website",
    name: "Business websites",
    metaTitle: "Business Website Design in Kigali",
    metaDescription:
      "Business website design in Kigali for companies, clinics, salons, restaurants and professionals. Show your services and get WhatsApp enquiries.",
    h1: "Business website design in Kigali",
    summary: "Your services, location, opening hours and contact details in one place, so customers can check you before they call.",
    intro: [
      "Before a new customer calls, or an organisation adds you to a supplier list, they often check whether you are real. A clear website with your services, past work and contact details settles that quickly.",
      "It does not have to be big. For most small companies, five good pages do more than twenty thin ones.",
    ],
    featuresTitle: "Pages a business website usually needs",
    features: [
      ["Home", "What you do, for whom and where, understood in a few seconds."],
      ["Services", "One section or page per service, using the words your customers use when they search."],
      ["Work or projects", "Photos and short descriptions of jobs you have completed."],
      ["About", "Who runs the business, your experience and any registrations clients ask for."],
      ["Contact", "Phone, WhatsApp, email, opening hours and a map to your location."],
    ],
    prepare: ["Your company name and logo", "A short description of each service", "Photos of your work, team or premises", "Address, opening hours and contact numbers"],
    faqs: [
      { q: "How many pages does a small business need?", a: "Usually about five: home, services, work, about and contact. You can add more later when you have something useful to put on them." },
      { q: "Can I get an email address with my company name?", a: "Yes. Once you own a domain you can use addresses such as info@yourcompany.rw through an email provider. We explain the options and yearly cost in your quote." },
      { q: "I already have a website. Can you improve it?", a: "Send us the link. We will tell you whether it is better to fix the current site or rebuild it." },
      { q: "Is a Facebook page enough?", a: "It helps, but you do not control how it looks or who sees it. A website belongs to you and can appear when people search Google for your service." },
    ],
    message: "Hello Shopyacu, I need a website for my business. We offer: ",
  },
  {
    slug: "school-church-ngo",
    name: "School, church and NGO websites",
    metaTitle: "School, Church & NGO Websites in Rwanda",
    metaDescription:
      "Website design in Rwanda for schools, churches and NGOs. Share programmes, news, events and contacts on a site your own team can update.",
    h1: "School, church and NGO website design in Rwanda",
    summary: "Programmes, news, photos and contact information that your community can find easily.",
    intro: [
      "Parents, members, partners and donors look for different things, but they share one problem: the information is often spread over WhatsApp groups and old posters. A website gives everyone the same up-to-date answer.",
      "We plan the site around the people who will use it, then keep updating simple enough for a staff member or volunteer.",
    ],
    featuresTitle: "What we plan for each type of organisation",
    features: [
      ["Schools", "Admissions steps, fees information, programmes, term dates, news and photos."],
      ["Churches", "Service times, location, ministries, events, messages and ways to give."],
      ["NGOs and associations", "Mission, projects, reports, partners, vacancies and a clear way to contact the right person."],
      ["More than one language", "Pages in Kinyarwanda, English or French when your readers need them. We agree on who provides the translations."],
    ],
    prepare: ["Your logo and official name", "Text about your mission and programmes", "Photos you have permission to publish", "The name of the person who will update the site"],
    faqs: [
      { q: "Can our own staff update the website?", a: "Yes, if you ask for an admin area. Tell us what you will update most often, such as news or events, and we will plan the site around it." },
      { q: "Can we publish photos of children?", a: "Get permission from parents or guardians first, and avoid showing full names beside photos. We can plan the pages so they work well without identifying children." },
      { q: "Can the site be in Kinyarwanda and English?", a: "Yes. Tell us which languages you need at the start, because it affects the design and the amount of text to prepare." },
      { q: "Can people donate through the website?", a: "The site can show your official giving details. Online card or Mobile Money donations need an account with a payment provider in your organisation's name." },
    ],
    message: "Hello Shopyacu, we need a website for our school, church or organisation: ",
  },
];

export function getWebsiteSolution(slug: string) {
  return websiteSolutions.find((solution) => solution.slug === slug);
}
