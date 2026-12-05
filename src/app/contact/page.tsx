import ContactForm from '@/components/ContactForm'
import React from 'react'
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Paras Punjabi - Contact",
  description:
    "Get in touch with Paras Punjabi for collaboration, freelance projects, or career opportunities in Python, FastAPI, React, Next.js, Node.js, TensorFlow, PyTorch, OpenCV, LangChain, Docker, Kubernetes, SQL, Kafka, AI, ML, and full-stack development.",
  alternates: {
    canonical: "https://paras-punjabi.vercel.app/contact",
  },
  openGraph: {
    url: "https://paras-punjabi.vercel.app/contact",
    title: "Paras Punjabi - Contact",
    description:
      "Reach out to Paras Punjabi for collaborations, hiring, or networking. Experienced in Python, FastAPI, React, Next.js, Node.js, TensorFlow, PyTorch, OpenCV, LangChain, Docker, Kubernetes, SQL, Kafka, AI, ML, RAG, and full-stack development.",
    images: [
      {
        url: "https://paras-punjabi.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Paras Punjabi — Contact",
        type: "image/png",
      },
    ],
    siteName: "Paras Punjabi Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paras Punjabi — Contact",
    description:
      "Get in touch with Paras Punjabi for collaborations, software engineering opportunities, or technical discussions.",
    images: ["https://paras-punjabi.vercel.app/og-image.png"],
  },
  keywords: ['Paras Punjabi', ' contact', ' get in touch', ' collaborations', ' hire', ' freelance', ' Python', ' FastAPI', ' React', ' Next.js', ' Node.js', ' TensorFlow', ' PyTorch', ' OpenCV', ' LangChain', ' Docker', ' Kubernetes', ' SQL', ' Kafka', ' AI', ' ML', ' RAG', ' full-stack developer'],
  authors: [{ name: "Paras Punjabi" }],
};

const Contact = () => {
  return (
    <ContactForm/>
  )
}

export default Contact