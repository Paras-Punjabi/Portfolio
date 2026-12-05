import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://paras-punjabi.vercel.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Paras Punjabi — Software Engineer | Backend, Distributed Systems & GenAI",
    template: "%s | Paras Punjabi",
  },
  description:
    "Portfolio of Paras Punjabi — Engineer at Qualcomm and B.Tech CSE graduate from NIT Patna (8.52 CGPA). Specializing in Python, FastAPI, Kafka, Distributed Systems, Next.js, AWS, and Generative AI (RAG). AWS Certified Solutions Architect & AI Practitioner.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    shortcut: "/favicon.png",
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: "Paras Punjabi — Software Engineer | Engineer at Qualcomm",
    description:
      "Engineer at Qualcomm & NIT Patna CSE graduate. Building scalable backend microservices, Kafka pipelines, full-stack Next.js apps, and Generative AI (RAG) systems.",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Paras Punjabi — Software Engineer | Qualcomm | NIT Patna",
        type: "image/png",
      },
      {
        url: `${SITE_URL}/me.jpg`,
        width: 800,
        height: 800,
        alt: "Paras Punjabi — Software Engineer",
        type: "image/jpeg",
      },
    ],
    siteName: "Paras Punjabi Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paras Punjabi — Software Engineer | Engineer at Qualcomm",
    description:
      "Engineer at Qualcomm & NIT Patna CSE graduate specializing in Backend Systems, Distributed Architectures, Full Stack Development, and Generative AI (RAG).",
    images: [`${SITE_URL}/og-image.png`],
  },
  keywords: [
    "Paras Punjabi",
    "Software Engineer",
    "Engineer at Qualcomm",
    "Qualcomm",
    "NIT Patna",
    "Backend Developer",
    "Distributed Systems",
    "Python",
    "FastAPI",
    "Apache Kafka",
    "Elasticsearch",
    "Next.js",
    "React",
    "Generative AI",
    "RAG",
    "LangChain",
    "AWS Certified Solutions Architect",
    "AWS Certified AI Practitioner",
    "Full Stack Developer",
  ],
  authors: [{ name: "Paras Punjabi", url: SITE_URL }],
  creator: "Paras Punjabi",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Paras Punjabi Portfolio",
      description:
        "Personal portfolio of Paras Punjabi — Software Engineer at Qualcomm, NIT Patna CSE graduate, Backend & Generative AI Engineer.",
      inLanguage: "en-US",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Paras Punjabi",
      url: SITE_URL,
      image: `${SITE_URL}/me.jpg`,
      email: "mailto:paraspunjabi2002@gmail.com",
      jobTitle: "Engineer",
      worksFor: {
        "@type": "Organization",
        name: "Qualcomm",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "National Institute of Technology Patna",
        sameAs: "https://www.nitp.ac.in/",
      },
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "AWS Certified Solutions Architect – Associate",
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "AWS Certified AI Practitioner",
        },
      ],
      knowsAbout: [
        "Python",
        "C/C++",
        "Java",
        "TypeScript",
        "FastAPI",
        "Apache Kafka",
        "Elasticsearch",
        "Distributed Systems",
        "Microservices",
        "Next.js",
        "React",
        "Node.js",
        "PostgreSQL",
        "Docker",
        "Kubernetes",
        "Amazon Web Services (AWS)",
        "Generative AI",
        "Retrieval-Augmented Generation (RAG)",
        "LangChain",
        "LangGraph",
      ],
      sameAs: [
        "https://github.com/Paras-Punjabi",
        "https://www.linkedin.com/in/paras-punjabi-0b7669220/",
        "https://leetcode.com/Paras_Punjabi/",
        "https://codeforces.com/profile/Paras_Punjabi",
        "https://www.instagram.com/paras.punjabi.7/",
        "https://www.facebook.com/paras.punjabi.7/",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
