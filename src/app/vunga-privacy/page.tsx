import BlurFade from "@/components/magicui/blur-fade";
import { allPosts } from "content-collections";
import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy - Vunga",
  description: "Thoughts on software development, life, and more.",
  openGraph: {
    title: "Privacy Policy - Vunga",
    description: "Thoughts on software development, life, and more.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy - Vunga",
    description: "Thoughts on software development, life, and more.",
  },
};

const BLUR_FADE_DELAY = 0.04;

export default function BlogPage() {
  const sortedPosts = [...allPosts].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return (
    <section id="blog">
      <BlurFade delay={BLUR_FADE_DELAY}>
        <h1 className="text-2xl font-semibold tracking-tight mb-2">
          Privacy Policy
        </h1>
        <p className="text-sm text-muted-foreground mb-8">
         # Privacy Policy for Vunga

Vunga (package name: `com.vunga.app`) is provided by Lende (Lende-Systems). This Privacy Policy explains how we collect, use, and protect information when you use the app. By using Vunga, you agree to this Policy.



## Information We Collect

- Device information (model, OS version, language, country).
- Usage analytics (events, screens, interactions).
- Crash and performance data.
- Account information you provide (e.g., email).
- Push notification tokens to deliver messages.



## How We Use Information

- Provide and improve app functionality.
- Personalize content and features.
- Measure usage and better understand product performance.
- Diagnose crashes and improve stability.
- Send push notifications you opt into (you may disable in settings).



## Sharing of Information

- Analytics providers (e.g., Google Analytics for Firebase).
- Crash reporting providers (e.g., Firebase Crashlytics).
- Push notifications provider (e.g., Firebase Cloud Messaging).
- Authentication providers when you sign in (e.g., email, OAuth).
- Service providers that help us operate the app (hosting, support) under confidentiality obligations.
- Legal authorities if required by law, to protect rights, or investigate misuse.



## Data Retention

We keep personal data only as long as necessary for the purposes described in this Policy or as required by law. You may request deletion of your account or certain data by contacting us at kamsesakond@outlook.com.



## Security

We implement reasonable technical and organizational measures to protect information. However, no method of transmission or storage is 100% secure.



## Children’s Privacy

The app is not directed to children under 13 (or the minimum age in your jurisdiction). If you believe a child provided personal information, contact us to delete it.



## Your Rights & Choices

Depending on your location (e.g., EU/EEA, UK, California), you may have rights to access, correct, delete, or port your data, and object to certain processing. To exercise rights, contact us at kamsesakond@outlook.com.



## International Transfers

Your information may be processed and stored in countries other than your own. Where required, we rely on appropriate safeguards for international transfers.



## Third-Party Services & SDKs

The app may integrate the following services:

- **Analytics**: Google Analytics for Firebase (Google LLC).
- **Crash reporting**: Firebase Crashlytics (Google LLC).
- **Push**: Firebase Cloud Messaging (Google LLC).
- **Authentication**: Firebase Authentication / OAuth providers.



## Changes to This Policy

We may update this Policy to reflect changes to the app or applicable laws. We will post the updated Policy with a new “Effective date”.



## Contact Us

If you have questions about this Policy or privacy practices, contact us:

- Email: kamsesakond@outlook.com
- Website: kondwerani.github.io
- Address: 8, Kalulu Close, Tikumbe,Blantyre
- Country/Region: Malawi



## Effective Date

2026-12-07
        </p>
      </BlurFade>

      
    </section>
  );
}