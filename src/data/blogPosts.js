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
]

// 🔽 De la más nueva a la más vieja, mismo patrón que News y WriteUps
export const sortedBlogPosts = [...BLOG_POSTS].sort((a, b) =>
  b.date.localeCompare(a.date),
)
