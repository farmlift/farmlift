import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { Button } from "@/app/components/Button";
import { Notice } from "@/app/components/Notice";

export const metadata = pageMetadata(
  "Training Materials — Farm Lift International",
  "Training materials and agricultural education resources will be made available as programmes are developed and implemented."
);

const products = [
  {
    name: "[Product name]",
    price: "[Price]",
    description: "[Description]",
  },
  {
    name: "[Product name]",
    price: "[Price]",
    description: "[Description]",
  },
  {
    name: "[Product name]",
    price: "[Price]",
    description: "[Description]",
  },
];

export default function Training() {
  return (
    <div className="flex flex-col flex-1">
      <Section bg="white" py="16">
        <Container>
          <div className="text-center mb-12">
            <Heading level={1} className="mb-3 text-center mx-auto max-w-2xl">
              Training Materials
            </Heading>
            <p className="text-textmuted text-sm leading-relaxed">
              Training materials and agricultural education resources will be made available as programmes are developed and implemented.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {products.map((product, idx) => (
              <Card key={idx}>
                <Heading level={2} className="mb-2">
                  {product.name}
                </Heading>
                <p className="text-textmuted text-sm mb-4 flex-1">
                  {product.description}
                </p>
                <div className="mt-auto pt-4 border-t border-border">
                  <div className="text-sm font-semibold text-textdark mb-2">
                    {product.price}
                  </div>
                  <Button disabled size="sm">
                    Buy
                  </Button>
                  <p className="mt-2 text-[0.8rem] text-textmuted italic">
                    Payment provider not yet connected. This button will activate once NardoPay integration is complete.
                  </p>
                </div>
              </Card>
            ))}
          </div>

          <Notice variant="integrity" title="Information Integrity">
            No training materials are currently available for purchase. No products, prices, or descriptions exist. All training material offerings are future ambitions subject to verification and partnership.
          </Notice>
        </Container>
      </Section>
    </div>
  );
}
