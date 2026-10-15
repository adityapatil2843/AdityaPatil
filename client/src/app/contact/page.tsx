import { Metadata } from "next";
import { getProfile, getSocialLinks } from "@/services/portfolioService";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { ContactFormUI } from "@/components/contact/ContactFormUI";
import { ContactDetails } from "@/components/contact/ContactDetails";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Aditya Patil for AI engineering roles, software development opportunities, and technical collaborations.",
};

export default async function ContactPage() {
  const profile = await getProfile();
  const socialLinks = await getSocialLinks();

  return (
    <div className="py-10 sm:py-16">
      <Container size="full">
        <SectionHeading
          number="05"
          tag="COMMUNICATION PROTOCOL"
          title="INITIALIZE CONTACT"
          subtitle="Send a message directly through the terminal interface or connect via verified social channels."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Form Terminal (7 cols) */}
          <div className="lg:col-span-7">
            <TerminalWindow
              title="DISPATCH_MESSAGE.EXE"
              statusText="READY_FOR_INPUT"
              className="w-full"
            >
              <div className="text-xs font-mono text-[var(--text-muted)] mb-4 pb-2 border-b border-[var(--border-color)]">
                {"//"} TRANSMISSION BUFFER INITIALIZED — ENTER MESSAGE PARAMETERS
              </div>
              <ContactFormUI />
            </TerminalWindow>
          </div>

          {/* Right: Direct Information & Channels (5 cols) */}
          <div className="lg:col-span-5">
            <ContactDetails profile={profile} socialLinks={socialLinks} />
          </div>
        </div>
      </Container>
    </div>
  );
}
