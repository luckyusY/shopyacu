// Search-facing copy for each course landing page (/courses/<slug>). Kept apart
// from courses.ts so client components that only need slugs stay small.
export type Faq = { q: string; a: string };

export type CourseSeo = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  audience: string[];
  faqs: Faq[];
};

export const courseSeo: Record<string, CourseSeo> = {
  "ai-course": {
    metaTitle: "AI Training in Kigali: One-Month AI Course",
    metaDescription:
      "Practical AI training in Kigali, Rwanda. Learn prompting, AI for office work, marketing and simple automation in one month. RWF 200,000. Register on WhatsApp.",
    h1: "AI training in Kigali, Rwanda",
    intro: [
      "AI tools can draft an email, summarise a long report, write product captions or tidy up a spreadsheet, but only if you know how to ask and how to check the answer. This one-month course teaches both.",
      "You start with what AI can and cannot do, then use it on everyday work: research, documents, customer replies and marketing. In the last week you build a workflow for a task you do yourself. No programming is needed.",
    ],
    audience: [
      "Office staff who write reports, emails and summaries",
      "Business owners who handle their own marketing and customer messages",
      "Students and job seekers who want a practical digital skill",
      "Teams that want to use AI at work safely",
    ],
    faqs: [
      { q: "Do I need to know programming to learn AI?", a: "No. This course is about using AI tools for real work, not building them. If you can use a browser and type a message, you can follow it." },
      { q: "How much does the AI course cost?", a: "The course costs RWF 200,000 for one month." },
      { q: "Will I learn to use AI for my business?", a: "Yes. Week 3 covers captions, product descriptions, customer support replies and campaign planning, and week 4 is a project built around a business use case." },
      { q: "Is it safe to put my work into AI tools?", a: "Some information should never be shared with an AI tool. Safe and responsible use is part of week 1, including checking answers before you rely on them." },
    ],
  },
  "excel-course": {
    metaTitle: "Excel Training in Kigali: One-Month Course",
    metaDescription:
      "Learn Excel in Kigali, Rwanda: formulas, pivot tables, charts and dashboards in a practical one-month course. RWF 200,000. Register on WhatsApp.",
    h1: "Excel training in Kigali, Rwanda",
    intro: [
      "Many offices in Kigali run on Excel: stock lists, sales records, budgets, attendance and monthly reports. This one-month course takes you from basic data entry to building a report someone else can read and trust.",
      "Each week adds one layer. You set up clean tables, then use formulas, then turn the numbers into charts and pivot tables, and finish by building a complete tracker.",
    ],
    audience: [
      "Accounting, admin and stock staff",
      "Shop owners who want to track sales and expenses",
      "Job seekers applying for office roles",
      "Anyone who uses Excel but still does the sums by hand",
    ],
    faqs: [
      { q: "Is this Excel course for beginners?", a: "Yes. Week 1 starts with workbook setup, tables and data entry, so you do not need earlier Excel experience." },
      { q: "Which formulas will I learn?", a: "You will use SUM, AVERAGE, COUNT and IF, and learn the basics of VLOOKUP and XLOOKUP, along with dates and percentages." },
      { q: "Does the course cover pivot tables and dashboards?", a: "Yes. Week 3 covers charts, pivot tables, dashboard layout and monthly sales and expense reports." },
      { q: "How much is the Excel course?", a: "The course costs RWF 200,000 for one month." },
    ],
  },
  "digital-marketing-course": {
    metaTitle: "Digital Marketing Course in Kigali, Rwanda",
    metaDescription:
      "One-month digital marketing course in Kigali: social media content, paid ads, WhatsApp selling and analytics. RWF 200,000. Register on WhatsApp.",
    h1: "Digital marketing course in Kigali, Rwanda",
    intro: [
      "Posting every day is not the same as selling. This one-month course teaches you to choose the right customer, make an offer they understand, and move them from a post to a WhatsApp conversation to an order.",
      "You will plan content for Instagram and Facebook, learn how paid ads are structured and budgeted, and read the results so you know what to improve. The final week is a full campaign plan.",
    ],
    audience: [
      "Business owners who promote their own shop or service",
      "People managing social media pages for a company",
      "Graduates who want to work in marketing",
      "Freelancers who want to offer marketing services",
    ],
    faqs: [
      { q: "Which platforms does the course cover?", a: "The course focuses on Instagram, Facebook and WhatsApp selling, plus the basics of ads, landing pages and analytics." },
      { q: "Will I learn how to run paid ads?", a: "Yes. Week 3 covers how campaigns are structured, how to set a budget, and what happens after someone taps the ad. Any advertising money you spend on a platform is separate from the course fee." },
      { q: "Do I need a business to join?", a: "No. If you do not have one, you can plan your final campaign around an example product or service." },
      { q: "How much is the digital marketing course?", a: "The course costs RWF 200,000 for one month." },
    ],
  },
  "full-stack-development-course": {
    metaTitle: "Web Development Course in Kigali, Rwanda",
    metaDescription:
      "Learn web development in Kigali: HTML, CSS, JavaScript, React, APIs and databases in a one-month introduction. RWF 200,000. Register on WhatsApp.",
    h1: "Web development course in Kigali, Rwanda",
    intro: [
      "This is a one-month introduction to full stack development: the part of a website people see, the part that stores the data, and how the two connect.",
      "You begin with HTML, CSS and JavaScript, move on to React, then add an API and a database. In the final week you build a small app and put it online. One month will not make you a senior developer, but it gives you a working project and a clear path for what to learn next.",
    ],
    audience: [
      "Beginners who want to start coding",
      "Students who want a project for their portfolio",
      "Designers who want to build what they design",
      "Founders who want to understand how web apps work",
    ],
    faqs: [
      { q: "Can I join with no coding experience?", a: "Yes. The first week covers HTML, CSS and JavaScript basics. Expect to practise between lessons, because the pace is quick." },
      { q: "What will I build?", a: "A small web app with a frontend, a backend and a database, deployed online so you can share the link." },
      { q: "What is full stack development?", a: "It means working on both the frontend, which is what users see, and the backend, which handles data and logic." },
      { q: "How much is the web development course?", a: "The course costs RWF 200,000 for one month." },
    ],
  },
};
