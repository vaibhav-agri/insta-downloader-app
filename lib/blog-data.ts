export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  content: {
    heading?: string;
    paragraphs: string[];
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-download-instagram-reels-in-hd",
    title: "How to Download Instagram Reels in Full HD Without Watermark",
    excerpt:
      "Learn the fastest and cleanest way to save public Instagram Reels directly to your phone or PC in original quality.",
    category: "Guides",
    date: "Dec 05, 2026",
    readTime: "3 min read",
    author: "Editorial Team",
    content: [
      {
        paragraphs: [
          "Saving Instagram Reels for offline viewing or creative inspiration shouldn't require sketchy apps or login credentials. With a browser-based tool, you can fetch the original MP4 stream in seconds.",
        ],
      },
      {
        heading: "Step 1: Copy the Reel Link",
        paragraphs: [
          "Open Instagram, tap the Share icon (paper airplane) on the Reel you want to save, and select 'Copy Link'.",
        ],
      },
      {
        heading: "Step 2: Paste & Download",
        paragraphs: [
          "Head over to our homepage, paste the link into the search bar, and click Fetch Media. Within a couple of seconds, you will see the preview and a direct Download HD button.",
        ],
      },
    ],
  },
  {
    slug: "view-instagram-stories-anonymously",
    title: "Can You View Instagram Stories Anonymously in 2026?",
    excerpt:
      "Everything you need to know about viewing public Instagram stories and profile highlights without leaving a trace.",
    category: "Tips & Tricks",
    date: "Dec 02, 2026",
    readTime: "4 min read",
    author: "Editorial Team",
    content: [
      {
        paragraphs: [
          "Many users want to check public updates, brand announcements, or creator stories without appearing in the viewer list. While private accounts are strictly protected, public profiles can be previewed safely.",
        ],
      },
      {
        heading: "How Anonymous Viewing Works",
        paragraphs: [
          "When you enter a public @username on Instagram Story Viewer, our server fetches the publicly available media metadata without using your personal Instagram session.",
        ],
      },
    ],
  },
  {
    slug: "save-instagram-profile-picture-full-size",
    title: "How to View & Save Instagram Profile Pictures (DP) in Full Size",
    excerpt:
      "Instagram crops profile photos into tiny circles. Here is how to view and download any public DP in high resolution.",
    category: "Tools",
    date: "Nov 28, 2026",
    readTime: "2 min read",
    author: "Editorial Team",
    content: [
      {
        paragraphs: [
          "Instagram compresses and crops profile pictures on mobile and desktop. If you need a clear, full-resolution version of a public creator or brand logo, simply switch to the Username tab on our tool.",
        ],
      },
    ],
  },
];

export function getAllPosts() {
  return BLOG_POSTS;
}

export function getPostBySlug(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}