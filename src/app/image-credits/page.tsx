import type { Metadata } from "next";
import { InnerPage } from "@/components/pages/InnerPage";
import { ContentSection } from "@/components/ui/ContentSection";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Image Credits | Midwest Pixel Fest",
  description:
    "Photography credits for images used on the Midwest Pixel Fest website.",
  path: "/image-credits",
});

export default function ImageCreditsPage() {
  return (
    <InnerPage
      path="/image-credits"
      breadcrumbLabel="Image Credits"
      eyebrow="Site details"
      title="Image Credits"
      intro="Some photographs on this website illustrate the atmosphere we're building for our first Midwest Pixel Fest in 2027. They are not photos from a past Pixel Fest."
    >
      <ContentSection title="Festival artwork">
        <p>The homepage features an original AI-generated pixel art illustration inspired by the Kansas prairie. The town and characters are fictional.</p>
      </ContentSection>
      <ContentSection title="Arcade photography">
        <p>
          The arcade photograph used on this site is{" "}
          <a
            href="https://commons.wikimedia.org/wiki/File:Retrovolt_Arcade_2017_-_Arcade_Machines_1.jpg"
            className="text-cyan"
            target="_blank"
            rel="noopener noreferrer"
          >
            Retrovolt Arcade 2017 - Arcade Machines 1
          </a>{" "}
          by{" "}
          <a
            href="https://www.flickr.com/photos/arcade_perfect/39672054801/"
            className="text-cyan"
            target="_blank"
            rel="noopener noreferrer"
          >
            Arcade Perfect
          </a>
          , used under the{" "}
          <a
            href="https://creativecommons.org/licenses/by/2.0/"
            className="text-cyan"
            target="_blank"
            rel="license noopener noreferrer"
          >
            Creative Commons Attribution 2.0 license
          </a>
          . The image was resized for web display and is shown with a gradient
          and scanline styling.
        </p>
      </ContentSection>

      <ContentSection title="Magic: The Gathering photography">
        <p><a className="text-cyan" href="https://commons.wikimedia.org/wiki/File:Magic_The_Gathering_players.JPG">Magic The Gathering players</a> by U.S. Air Force photographer Airman 1st Class Kyle Gese. Public domain in the United States. Resized and displayed with cropping and a gradient overlay.</p>
      </ContentSection>
      <ContentSection title="Cosplay photography">
        <p><a className="text-cyan" href="https://commons.wikimedia.org/wiki/File:New_York_Comic_Con_2013_-_Cosplay_Contest_Group_Shot_(10275561506).jpg">New York Comic Con 2013 - Cosplay Contest Group Shot</a> by Richie S, used under <a className="text-cyan" href="https://creativecommons.org/licenses/by/2.0/" rel="license">CC BY 2.0</a>. Resized, cropped for display, and shown with a gradient overlay.</p>
      </ContentSection>
      <ContentSection title="Other imagery">
        <p>
          Additional illustrative photography comes from Pexels and Unsplash.
          Midwest Pixel Fest will share official event photography after the
          inaugural event.
        </p>
      </ContentSection>
    </InnerPage>
  );
}
