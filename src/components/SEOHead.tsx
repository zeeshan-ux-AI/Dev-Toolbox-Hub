import { useEffect } from "react";
import type { Tool } from "@/tools/data";

interface SEOHeadProps {
  title: string;
  description: string;
  keywords: string[];
  canonicalSlug?: string;
  tool?: Tool;
}

export function SEOHead({ title, description, keywords, canonicalSlug, tool }: SEOHeadProps) {
  const siteName = "DevToolbox Hub";
  const fullTitle = `${title} | ${siteName}`;
  const baseUrl = "https://devtoolboxhub.com";
  const canonical = canonicalSlug ? `${baseUrl}/tool/${canonicalSlug}` : baseUrl;

  useEffect(() => {
    document.title = fullTitle;

    const setMeta = (name: string, content: string, prop = false) => {
      const attr = prop ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    const setLink = (rel: string, href: string) => {
      let el = document.querySelector(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", rel);
        document.head.appendChild(el);
      }
      el.setAttribute("href", href);
    };

    const setJsonLd = (id: string, data: object) => {
      let el = document.getElementById(id);
      if (!el) {
        el = document.createElement("script");
        el.setAttribute("type", "application/ld+json");
        el.id = id;
        document.head.appendChild(el);
      }
      el.textContent = JSON.stringify(data);
    };

    const removeJsonLd = (id: string) => {
      const el = document.getElementById(id);
      if (el) el.remove();
    };

    // ── Basic SEO meta tags ───────────────────────────────────────────────────
    setMeta("description", description);
    setMeta("keywords", keywords.join(", "));
    setMeta("robots", "index, follow");
    setMeta("author", siteName);

    // ── Open Graph ────────────────────────────────────────────────────────────
    setMeta("og:title", fullTitle, true);
    setMeta("og:description", description, true);
    setMeta("og:type", "website", true);
    setMeta("og:url", canonical, true);
    setMeta("og:site_name", siteName, true);
    setMeta("og:image", `${baseUrl}/opengraph.jpg`, true);
    setMeta("og:image:width", "1200", true);
    setMeta("og:image:height", "630", true);

    // ── Twitter Card ──────────────────────────────────────────────────────────
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", fullTitle);
    setMeta("twitter:description", description);
    setMeta("twitter:image", `${baseUrl}/opengraph.jpg`);

    // ── Canonical ─────────────────────────────────────────────────────────────
    setLink("canonical", canonical);

    // ── JSON-LD Structured Data ───────────────────────────────────────────────
    if (tool) {
      // SoftwareApplication schema
      setJsonLd("jsonld-software", {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": tool.name,
        "description": tool.longDescription,
        "url": canonical,
        "applicationCategory": "DeveloperApplication",
        "operatingSystem": "Web Browser",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "featureList": tool.howToSteps,
        "isAccessibleForFree": true,
        "provider": {
          "@type": "Organization",
          "name": siteName,
          "url": baseUrl
        }
      });

      // HowTo schema
      if (tool.howToSteps.length > 0) {
        setJsonLd("jsonld-howto", {
          "@context": "https://schema.org",
          "@type": "HowTo",
          "name": `How to use the ${tool.name}`,
          "description": tool.longDescription,
          "step": tool.howToSteps.map((step, i) => ({
            "@type": "HowToStep",
            "position": i + 1,
            "name": `Step ${i + 1}`,
            "text": step
          }))
        });
      }

      // FAQPage schema
      if (tool.faqs.length > 0) {
        setJsonLd("jsonld-faq", {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": tool.faqs.map(faq => ({
            "@type": "Question",
            "name": faq.q,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.a
            }
          }))
        });
      }

      // BreadcrumbList schema
      setJsonLd("jsonld-breadcrumb", {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": baseUrl },
          { "@type": "ListItem", "position": 2, "name": `${tool.category} Tools`, "item": `${baseUrl}/?category=${tool.category}` },
          { "@type": "ListItem", "position": 3, "name": tool.name, "item": canonical }
        ]
      });
    } else {
      removeJsonLd("jsonld-software");
      removeJsonLd("jsonld-howto");
      removeJsonLd("jsonld-faq");
      removeJsonLd("jsonld-breadcrumb");
    }

    return () => {
      if (!tool) {
        removeJsonLd("jsonld-software");
        removeJsonLd("jsonld-howto");
        removeJsonLd("jsonld-faq");
        removeJsonLd("jsonld-breadcrumb");
      }
    };
  }, [fullTitle, description, keywords, canonical, tool]);

  return null;
}
