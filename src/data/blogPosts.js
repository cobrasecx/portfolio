// blogPosts.js — datos del Blog, compartidos entre la lista y el detalle de cada post
// 📝 excerpt: resumen corto para la tarjeta de la lista
// 📝 content: el artículo completo, como array de párrafos (así el JSX hace un <p> por cada uno)
export const BLOG_POSTS = [
  {
    id: 'why-your-business-needs-a-website',
    date: '2026-11-29',
    author: 'betoayza',
    image: 'img/blog/why-your-business-needs-a-website.svg',
    imageAlt: 'Why your business needs its own website',
    title: 'Why your business needs its own website',
    excerpt:
      'Relying only on social media for your business is risky. Here is why owning your website matters more than ever.',
    content: [
      "If your business only exists on Instagram or a WhatsApp catalog, you're building on rented land. An algorithm change, a banned account, or a platform shutdown can wipe out your entire presence overnight, along with every customer who only knew how to find you there.",
      'A website is the one digital asset you fully own and control. Nobody can change your layout, hide your posts from your own audience, or force you to pay for visibility you used to get for free. It is yours, permanently, on your own terms.',
      'It also builds trust. A real website with your own domain signals professionalism in a way a social media profile cannot: customers can research you, read about your services, and reach out directly, without needing an account on any particular platform.',
      'Finally, a website works for you around the clock. It shows up in search engines, it can be found at 3 a.m., and it keeps presenting your business even while you sleep, something a feed post buried under newer content simply cannot do.',
      "This portfolio itself is proof of that mindset: instead of depending only on third-party profiles, I'm investing time in a space I fully own and control.",
    ],
  },
  {
    id: 'why-your-business-needs-cybersecurity',
    date: '2026-12-03',
    author: 'betoayza',
    image: 'img/blog/why-your-business-needs-cybersecurity.svg',
    imageAlt: 'Why your business needs cybersegurity',
    title: 'Why your business needs Cybersecurity',
    excerpt:
      'Ignoring cybersecurity is a costly mistake. A single breach can wipe out trust, data and revenue overnight.',
    content: [
      'Many small and medium businesses still treat cybersecurity as something only large corporations need to worry about. The reality is the opposite: attackers often target smaller companies precisely because they assume protections are weaker and the potential payoff is still worth it.',
      'A data breach does not just expose customer information. It damages the trust you spent years building. Customers who lose confidence in how you handle their data rarely come back, and word travels fast in a connected world.',
      'The financial impact goes beyond the immediate incident. Recovery costs, legal fees, regulatory fines and lost business can add up to far more than the price of preventing the attack in the first place. For a small business, a single serious incident can be enough to close the doors.',
      'Basic hygiene goes a long way: strong and unique passwords, multi-factor authentication, regular backups, patched software and a team that knows how to recognize a phishing email. None of these require a huge budget, but together they close the door on the vast majority of opportunistic attacks.',
      'Cybersecurity is not a product you buy once and forget about. It is an ongoing practice, like locking the door every night. The businesses that understand this are the ones that survive the incidents that inevitably come.',
    ],
  },
  {
    id: '5-web-security-mistakes-small-business',
    date: '2026-12-19',
    author: 'betoayza',
    image: 'img/blog/5-web-security-mistakes-small-business.svg',
    imageAlt: '5 web security mistakes in small business websites',
    title: '5 web security mistakes I see in small business websites',
    excerpt:
      'From weak passwords to missing HTTPS, these are the most common security mistakes I find in small business websites — and how to fix them.',
    content: [
      'When I review small business websites, I often see the same security mistakes over and over. None of them require a huge budget to fix, but together they leave the door wide open for attackers. Here are the five most common ones, and what you can do about each.',
      '1. Weak or reused passwords. Many small businesses use the same password across email, social media, and their website admin panel. If one service is breached, attackers can access everything. Fix: use a password manager and enable multi-factor authentication (MFA) on every account that supports it.',
      "2. Missing HTTPS. Some sites still run on HTTP, or have HTTPS configured but not enforced. Without HTTPS, data sent between visitors and your site (like login credentials or contact form messages) travels in plain text. Fix: get a free certificate from Let's Encrypt and redirect all HTTP traffic to HTTPS.",
      '3. Outdated software. WordPress plugins, themes, and CMS versions that are not updated regularly are the most common entry point for attackers. Fix: enable automatic updates where possible, and remove any plugin or theme you are not actively using.',
      '4. Unprotected contact forms. Contact forms that do not validate input or lack spam protection can be abused to send phishing emails or inject malicious code. Fix: use a form service that handles validation and spam filtering, or add a CAPTCHA and server-side validation.',
      '5. No backups. Many small businesses have no recent backup of their website or customer data. If a site is defaced, infected, or accidentally deleted, recovery can take days or weeks. Fix: set up automated daily backups to a separate location, and test a restore at least once to make sure it works.',
      'None of these fixes require a security team or a large budget. They are basic hygiene, like locking the door every night. If you run a small business and want to know how your site stacks up, feel free to reach out — I am always happy to take a look.',
    ],
  },
]

// 🔽 De la más nueva a la más vieja, mismo patrón que News y WriteUps
export const sortedBlogPosts = [...BLOG_POSTS].sort((a, b) =>
  b.date.localeCompare(a.date),
)
