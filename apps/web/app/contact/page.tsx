import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";

export const metadata = pageMetadata(
  "Contact Farm Lift International",
  "Get in touch with Farm Lift International through its social channels."
);

const channels = [
  {
    label: "Instagram",
    value: "@farmliftinternational",
    href: "https://www.instagram.com/farmliftinternational/",
  },
  {
    label: "Facebook",
    value: "Farm Lift International",
    href: "https://www.facebook.com/search/pages/?q=Farm%20Lift%20International",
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
          <div className="grid md:grid-cols-2 gap-6">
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
                <li><span className="font-semibold text-forest">Directory: </span>Listed on WeHelp</li>
              </ul>
            </Card>
          </div>
        </Container>
      </Section>
    </div>
  );
}
