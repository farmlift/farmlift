"use client";

import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    PayPal?: {
      Donation?: {
        Button: (options: {
          env: "sandbox";
          hosted_button_id: string;
          image: { src: string; title: string; alt: string };
          onComplete: (params: unknown) => void;
        }) => { render: (selector: string) => void };
      };
    };
  }
}

export function PayPalDonateSdkButton({ hostedButtonId }: { hostedButtonId: string }) {
  const container = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const target = container.current;
    if (!target) return;
    const elementId = `paypal-donate-${Math.random().toString(36).slice(2)}`;
    target.id = elementId;
    const script = document.createElement("script");
    script.src = "https://www.paypalobjects.com/donate/sdk/donate-sdk.js";
    script.charset = "UTF-8";
    script.async = true;
    script.onload = () => {
      try {
        const donation = window.PayPal?.Donation;
        if (!donation) {
          setMessage("PayPal sandbox support button could not be loaded.");
          return;
        }
        donation.Button({
          env: "sandbox",
          hosted_button_id: hostedButtonId,
          image: {
            src: "https://www.paypalobjects.com/en_US/i/btn/btn_donateCC_LG.gif",
            title: "PayPal sandbox support button",
            alt: "Support Farm Lift with PayPal",
          },
          onComplete: () => setMessage("Sandbox donation test completed. No real money moved."),
        }).render(`#${elementId}`);
      } catch {
        setMessage("PayPal sandbox support button could not be loaded.");
      }
    };
    script.onerror = () => setMessage("PayPal sandbox support button could not be loaded.");
    document.body.appendChild(script);
    return () => {
      script.remove();
      target.replaceChildren();
      target.removeAttribute("id");
    };
  }, [hostedButtonId]);

  return <div>
    <div ref={container} role="group" aria-label="PayPal sandbox support button" />
    <p aria-live="polite" className="mt-2 text-sm text-textmuted">{message}</p>
    <p className="mt-2 text-sm text-textmuted">Sandbox only. No real money will move.</p>
  </div>;
}
