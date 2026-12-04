"use client";

import React from "react";
import { useLang } from "@/components/LangProvider";
import { generateSchema } from "@/app/schema";
import { SITE_URL } from "@/lib/site-config";

export function StructuredData() {
  const { t, locale } = useLang();

  const inLanguage =
    locale === "es" ? "es-BO" : locale === "zh" ? "zh-CN" : locale === "qu" ? "qu-BO" : "en-US";

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/${locale}/#faq`,
    "inLanguage": inLanguage,
    "mainEntity": t.faq.items.map((item: { question: string; answer: string }) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer,
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSchema(locale)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
