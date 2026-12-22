import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";

export const metadata = pageMetadata(
  "Contact Farm Lift International",
  "Contact Farm Lift International by email or use its published Instagram channel for general inquiries."
);

const channels = [
  {
    label: "Instagram",
    value: "@farmliftinternational",
    href: "https://www.instagram.com/farmliftinternational/",
  },
];

export default function Contact() {
  return (
    <div className="flex flex-col flex-1">
      <Section bg="white" py="16">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Heading level={1} className="mb-3 text-center mx-auto max-w-2xl">
              Get in Touch
            </Heading>
            <p className="text-textmuted">Get in touch with Farm Lift International.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <Heading level={2} className="mb-3">Email</Heading>
              <p className="mb-3 text-sm leading-relaxed text-textmuted">For general questions, training, products, or partnership inquiries:</p>
              <a className="break-all font-semibold text-forest underline underline-offset-4" href="mailto:farmliftinternational@gmail.com">farmliftinternational@gmail.com</a>
            </Card>
            <Card>
              <Heading level={2} className="mb-3">Based in</Heading>
              <p className="text-textmuted text-sm">Blaine, Minnesota, United States</p>
            </Card>
            <Card>
              <Heading level={2} className="mb-3">Public channels</Heading>
              <ul className="space-y-3 text-sm">
                {channels.map((channel) => (
                  <li key={channel.label}>
                    <span className="font-semibold text-forest">{channel.label}: </span>
                    <a className="text-agri underline underline-offset-4" href={channel.href} target="_blank" rel="noreferrer">
                      {channel.value}
                    </a>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </Container>
      </Section>
    </div>
  );
}
