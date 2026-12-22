"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

type Mode = "sandbox" | "live";
type EligibleMethod = "paypal" | "paylater" | "credit" | "venmo" | "card" | "advanced_cards" | "applepay" | "googlepay";
type OrderPromise = Promise<{ orderId: string }>;

interface EligibleMethods {
  isEligible(method: EligibleMethod): boolean;
  getDetails(method: "paylater" | "credit" | "googlepay" | "applepay"): Record<string, unknown>;
}

interface PaymentSession {
  start(options: { presentationMode: "auto" }, order: OrderPromise): Promise<unknown>;
  hasReturned?(): boolean;
  resume?(): Promise<void>;
}

interface SessionOptions {
  onApprove(data: { orderId: string }): Promise<void>;
  onCancel(): void;
  onError(): void;
}

interface CardFieldsSession {
  createCardFieldsComponent(options: { type: "number" | "expiry" | "cvv"; placeholder: string }): HTMLElement;
  submit(orderId: string): Promise<{ data: { orderId?: string; message?: string }; state: string }>;
}

interface GuestPaymentSession {
  start(options: { presentationMode: "auto"; targetElement?: HTMLElement }, order: OrderPromise): Promise<unknown>;
}

interface GooglePaySession {
  formatConfigForPaymentRequest(config: unknown): Record<string, unknown>;
  confirmOrder(input: { orderId: string; paymentMethodData: unknown }): Promise<{ status: string }>;
}

interface ApplePaySession {
  config(): Promise<{ merchantCapabilities: string[]; supportedNetworks: string[] }>;
  validateMerchant(input: { validationUrl: string }): Promise<{ merchantSession: unknown }>;
  confirmOrder(input: { orderId: string; token: unknown; billingContact?: unknown; shippingContact?: unknown }): Promise<{ status?: string }>;
}

interface PayPalSdk {
  findEligibleMethods(input: { currencyCode: "USD"; countryCode: "US"; amount: string }): Promise<EligibleMethods>;
  createPayPalOneTimePaymentSession(options: SessionOptions): PaymentSession;
  createPayLaterOneTimePaymentSession(options: SessionOptions): PaymentSession;
  createPayPalCreditOneTimePaymentSession(options: SessionOptions): PaymentSession;
  createVenmoOneTimePaymentSession(options: SessionOptions): PaymentSession;
  createPayPalGuestOneTimePaymentSession(options: SessionOptions & { onComplete(): void; onWarn?(): void }): Promise<GuestPaymentSession>;
  createCardFieldsOneTimePaymentSession(): CardFieldsSession;
  createGooglePayOneTimePaymentSession(): GooglePaySession;
  createApplePayOneTimePaymentSession(): Promise<ApplePaySession>;
}

interface GooglePaymentsClient {
  isReadyToPay(input: Record<string, unknown>): Promise<{ result: boolean }>;
  createButton(input: { onClick(): void }): HTMLElement;
  loadPaymentData(input: Record<string, unknown>): Promise<unknown>;
}

declare global {
  interface Window {
    paypal?: { createInstance(input: { clientId: string; components: string[]; pageType: "checkout" }): Promise<PayPalSdk> };
    google?: { payments: { api: { PaymentsClient: new (input: Record<string, unknown>) => GooglePaymentsClient } } };
    ApplePaySession?: {
      new(version: number, request: Record<string, unknown>): ApplePayTransaction;
      STATUS_SUCCESS: number;
      STATUS_FAILURE: number;
    };
  }
}

interface ApplePayTransaction {
  onvalidatemerchant: ((event: { validationURL: string }) => void) | null;
  onpaymentauthorized: ((event: { payment: { token: unknown; billingContact?: unknown; shippingContact?: unknown } }) => void) | null;
  oncancel: (() => void) | null;
  completeMerchantValidation(session: unknown): void;
  completePayment(result: { status: number }): void;
  begin(): void;
  abort(): void;
}

const presets = [1000, 2500, 5000, 10000];

function loadExternalScript(id: string, src: string): Promise<void> {
  const existing = document.getElementById(id) as HTMLScriptElement | null;
  if (existing?.dataset.loaded === "true") return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = existing ?? document.createElement("script");
    script.id = id;
    script.src = src;
    script.async = true;
    script.onload = () => {
      script.dataset.loaded = "true";
      resolve();
    };
    script.onerror = () => reject(new Error("A payment library could not be loaded."));
    if (!existing) document.head.appendChild(script);
  });
}

async function createOrder(amountMinor: number): Promise<{ orderId: string }> {
  const response = await fetch("/api/paypal/create", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amountMinor, requestId: crypto.randomUUID() }),
  });
  const data = await response.json() as { orderId?: string; error?: string };
  if (!response.ok || !data.orderId) throw new Error(data.error ?? "Checkout could not be started.");
  return { orderId: data.orderId };
}

async function createGooglePayOrder(amountMinor: number): Promise<{ orderId: string }> {
  const response = await fetch("/api/paypal/create", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amountMinor, paymentSource: "googlepay", requestId: crypto.randomUUID() }),
  });
  const data = await response.json() as { orderId?: string; error?: string };
  if (!response.ok || !data.orderId) throw new Error(data.error ?? "Checkout could not be started.");
  return { orderId: data.orderId };
}

async function createRedirectCheckout(amountMinor: number): Promise<void> {
  const response = await fetch("/api/paypal/create", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amountMinor, requestId: crypto.randomUUID() }),
  });
  const data = await response.json() as { approvalUrl?: string; error?: string };
  if (!response.ok || !data.approvalUrl) throw new Error(data.error ?? "PayPal checkout could not be started.");
  window.location.assign(data.approvalUrl);
}

async function captureOrder(orderId: string): Promise<void> {
  const response = await fetch("/api/paypal/capture", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ orderId }),
  });
  const data = await response.json() as { status?: string };
  if (response.status === 422 && data.status === "PAYER_ACTION_REQUIRED") {
    throw new Error("Additional payment verification is required. Check your PayPal account or choose another available method.");
  }
  if (!response.ok) throw new Error("Payment could not be confirmed. Please check your PayPal account before trying again.");
}

function checkoutError(error: unknown, fallback: string): string {
  return error instanceof Error && error.message.startsWith("Additional payment verification")
    ? error.message
    : fallback;
}

function makeButton(tagName: string, label: string): HTMLElement {
  const button = document.createElement(tagName);
  button.setAttribute("type", "pay");
  button.setAttribute("aria-label", label);
  button.setAttribute("class", "w-full");
  return button;
}

export function PayPalV6Checkout({ mode, clientId }: { mode: Mode; clientId: string }) {
  const [amount, setAmount] = useState(2500);
  const [otherAmount, setOtherAmount] = useState("");
  const [message, setMessage] = useState("Checking available PayPal payment methods…");
  const [loading, setLoading] = useState(true);
  const [cardFieldsEligible, setCardFieldsEligible] = useState(false);
  const [sdkErrorCode, setSdkErrorCode] = useState("");
  const [redirectBusy, setRedirectBusy] = useState(false);
  const paypalButton = useRef<HTMLDivElement>(null);
  const cardFields = useRef<HTMLDivElement>(null);
  const payLaterButton = useRef<HTMLDivElement>(null);
  const creditButton = useRef<HTMLDivElement>(null);
  const venmoButton = useRef<HTMLDivElement>(null);
  const applePayButton = useRef<HTMLDivElement>(null);
  const googlePayButton = useRef<HTMLDivElement>(null);
  const guestCardButton = useRef<HTMLDivElement>(null);
  const cardSession = useRef<CardFieldsSession | null>(null);

  const amountMinor = otherAmount ? Math.round(Number(otherAmount) * 100) : amount;
  const amountValid = Number.isSafeInteger(amountMinor) && amountMinor >= 100 && amountMinor <= 100000;

  useEffect(() => {
    let cancelled = false;
    const containers = [paypalButton, payLaterButton, creditButton, venmoButton, applePayButton, googlePayButton, guestCardButton, cardFields];
    for (const container of containers) container.current?.replaceChildren();
    cardSession.current = null;
    let initializationStage = "sdk-script";

    async function initialize() {
      setCardFieldsEligible(false);
      setSdkErrorCode("");
      setLoading(true);
      setMessage("Checking available PayPal payment methods…");
      if (!amountValid) {
        setLoading(false);
        setMessage("Choose an amount between $1 and $1,000 USD.");
        return;
      }
      const sdkBase = mode === "live" ? "https://www.paypal.com" : "https://www.sandbox.paypal.com";
      await loadExternalScript(`paypal-v6-${mode}`, `${sdkBase}/web-sdk/v6/core`);
      if (!clientId) throw new Error("PayPal checkout is not configured.");
      initializationStage = "sdk-instance";
      const sdk = await window.paypal?.createInstance({
        clientId,
        components: ["paypal-payments", "paypal-guest-payments", "venmo-payments", "card-fields", "googlepay-payments", "applepay-payments"],
        pageType: "checkout",
      });
      if (!sdk) throw new Error("PayPal checkout could not be initialized.");

      initializationStage = "eligibility";
      const eligible = await sdk.findEligibleMethods({ currencyCode: "USD", countryCode: "US", amount: (amountMinor / 100).toFixed(2) });
      if (cancelled) return;
      const isEligible: Record<EligibleMethod, boolean> = {
        paypal: eligible.isEligible("paypal"),
        paylater: eligible.isEligible("paylater"),
        credit: eligible.isEligible("credit"),
        venmo: eligible.isEligible("venmo"),
        card: eligible.isEligible("card"),
        advanced_cards: eligible.isEligible("advanced_cards"),
        applepay: eligible.isEligible("applepay"),
        googlepay: eligible.isEligible("googlepay"),
      };
      const available = Object.entries(isEligible)
        .filter(([, isMethodEligible]) => isMethodEligible)
        .map(([method]) => method as EligibleMethod);

      const callbacks: SessionOptions = {
        onApprove: async ({ orderId }) => {
          try {
            await captureOrder(orderId);
            setMessage("Payment confirmed. Thank you for supporting Farm Lift International.");
          } catch (error) {
            setMessage(checkoutError(error, "Payment could not be confirmed. Please check your PayPal account."));
            throw error;
          }
        },
        onCancel: () => setMessage("Checkout was cancelled. You can choose a payment method again."),
        onError: () => setMessage("PayPal checkout could not be completed. Try another available payment method."),
      };

      const addSessionButton = (container: HTMLDivElement | null, tag: string, label: string, session: PaymentSession) => {
        if (!container) return;
        const button = makeButton(tag, label);
        button.addEventListener("click", () => {
          if (!amountValid) {
            setMessage("Choose an amount between $1 and $1,000 USD.");
            return;
          }
          void session.start({ presentationMode: "auto" }, createOrder(amountMinor)).catch((error) => {
            setMessage(checkoutError(error, "PayPal checkout could not be started. Please try again."));
          });
        });
        container.appendChild(button);
      };

      if (isEligible.paypal) {
        const session = sdk.createPayPalOneTimePaymentSession(callbacks);
        if (session.hasReturned?.()) {
          await session.resume?.();
        } else {
          addSessionButton(paypalButton.current, "paypal-button", "Pay with PayPal", session);
        }
      }

      if (isEligible.paylater) {
        try {
          const details = eligible.getDetails("paylater");
          const session = sdk.createPayLaterOneTimePaymentSession(callbacks);
          const button = makeButton("paylater-button", "Pay Later with PayPal");
          if (typeof details.productCode === "string") button.setAttribute("productcode", details.productCode);
          if (typeof details.countryCode === "string") button.setAttribute("countrycode", details.countryCode);
          button.addEventListener("click", () => void session.start({ presentationMode: "auto" }, createOrder(amountMinor)).catch((error) => setMessage(checkoutError(error, "Pay Later checkout could not be started. Please try again."))));
          payLaterButton.current?.appendChild(button);
        } catch {
          // Keep other eligible methods available if PayPal details are temporarily unavailable.
        }
      }

      if (isEligible.credit && creditButton.current) {
        let countryCode: string | undefined;
        try {
          const details = eligible.getDetails("credit");
          if (typeof details.countryCode === "string") countryCode = details.countryCode;
        } catch {
          countryCode = undefined;
        }
        if (countryCode) {
          const session = sdk.createPayPalCreditOneTimePaymentSession(callbacks);
          const button = document.createElement("paypal-credit-button");
          (button as HTMLElement & { countryCode?: string }).countryCode = countryCode;
          button.setAttribute("aria-label", "Pay with PayPal Credit");
          button.addEventListener("click", () => {
            if (!amountValid) {
              setMessage("Choose an amount between $1 and $1,000 USD.");
              return;
            }
            void session.start({ presentationMode: "auto" }, createOrder(amountMinor)).catch((error) => {
              setMessage(checkoutError(error, "PayPal Credit checkout could not be started. Please try again."));
            });
          });
          creditButton.current.appendChild(button);
        }
      }

      if (isEligible.venmo) {
        const session = sdk.createVenmoOneTimePaymentSession(callbacks);
        addSessionButton(venmoButton.current, "venmo-button", "Pay with Venmo", session);
      }

      if (isEligible.applepay) {
        try {
          await loadExternalScript("apple-pay-sdk", "https://applepay.cdn-apple.com/jsapi/1.latest/apple-pay-sdk.js");
          if (!window.ApplePaySession) throw new Error("Apple Pay is not available in this browser.");
          const session = await sdk.createApplePayOneTimePaymentSession();
          const config = await session.config();
          const button = makeButton("apple-pay-button", "Pay with Apple Pay");
          button.setAttribute("buttonstyle", "black");
          button.setAttribute("type", "buy");
          button.setAttribute("locale", "en");
          button.addEventListener("click", () => {
            const transaction = new window.ApplePaySession!(4, {
              countryCode: "US",
              currencyCode: "USD",
              merchantCapabilities: config.merchantCapabilities,
              supportedNetworks: config.supportedNetworks,
              requiredBillingContactFields: ["name", "postalAddress"],
              requiredShippingContactFields: [],
              total: { label: "Farm Lift International LLC", amount: (amountMinor / 100).toFixed(2), type: "final" },
            });
            transaction.onvalidatemerchant = async ({ validationURL }) => {
              try {
                const { merchantSession } = await session.validateMerchant({ validationUrl: validationURL });
                transaction.completeMerchantValidation(merchantSession);
              } catch {
                transaction.abort();
                setMessage("Apple Pay merchant validation failed. Use another available method.");
              }
            };
            transaction.onpaymentauthorized = async ({ payment }) => {
              try {
                const { orderId } = await createOrder(amountMinor);
                const confirmation = await session.confirmOrder({ orderId, token: payment.token, billingContact: payment.billingContact, shippingContact: payment.shippingContact });
                if (confirmation.status === "PAYER_ACTION_REQUIRED") {
                  transaction.completePayment({ status: window.ApplePaySession!.STATUS_FAILURE });
                  setMessage("Additional payment verification is required. Choose another available method or contact support.");
                  return;
                }
                await captureOrder(orderId);
                transaction.completePayment({ status: window.ApplePaySession!.STATUS_SUCCESS });
                setMessage("Payment confirmed. Thank you for supporting Farm Lift International.");
              } catch {
                transaction.completePayment({ status: window.ApplePaySession!.STATUS_FAILURE });
                setMessage("Apple Pay could not complete this payment. Please try another method.");
              }
            };
            transaction.oncancel = () => setMessage("Apple Pay was cancelled.");
            transaction.begin();
          });
          applePayButton.current?.appendChild(button);
        } catch {
          // Apple Pay may be ineligible in this browser; continue rendering other methods.
        }
      }

      if (isEligible.googlepay) {
        try {
          await loadExternalScript("google-pay-sdk", "https://pay.google.com/gp/p/js/pay.js");
          const details = eligible.getDetails("googlepay");
          const session = sdk.createGooglePayOneTimePaymentSession();
          const config = session.formatConfigForPaymentRequest(details.config);
          if (window.google?.payments?.api) {
            const paymentsClient = new window.google.payments.api.PaymentsClient({
              environment: mode === "live" ? "PRODUCTION" : "TEST",
              paymentDataCallbacks: {
                onPaymentAuthorized: async (paymentData: { paymentMethodData: unknown }) => {
                  try {
                    const { orderId } = await createGooglePayOrder(amountMinor);
                    const result = await session.confirmOrder({ orderId, paymentMethodData: paymentData.paymentMethodData });
                    if (result.status === "PAYER_ACTION_REQUIRED") {
                      setMessage("Additional payment verification is required. Choose another available method or contact support.");
                      return { transactionState: "ERROR", error: { message: "Additional verification is required." } };
                    }
                    if (result.status !== "APPROVED") throw new Error("Google Pay order was not approved.");
                    await captureOrder(orderId);
                    setMessage("Payment confirmed. Thank you for supporting Farm Lift International.");
                    return { transactionState: "SUCCESS" };
                  } catch {
                    setMessage(checkoutError(new Error("Google Pay could not complete this payment."), "Google Pay could not complete this payment. Please try another method."));
                    return { transactionState: "ERROR", error: { message: "Payment could not be completed." } };
                  }
                },
              },
            });
            const ready = await paymentsClient.isReadyToPay({
              allowedPaymentMethods: config.allowedPaymentMethods,
              apiVersion: config.apiVersion,
              apiVersionMinor: config.apiVersionMinor,
            });
            if (ready.result && googlePayButton.current) {
              const button = paymentsClient.createButton({
                onClick: () => void paymentsClient.loadPaymentData({
                  ...config,
                  transactionInfo: { countryCode: config.countryCode, currencyCode: "USD", totalPriceStatus: "FINAL", totalPrice: (amountMinor / 100).toFixed(2) },
                  callbackIntents: ["PAYMENT_AUTHORIZATION"],
                }).catch(() => setMessage("Google Pay could not be opened. Please try another method.")),
              });
              button.setAttribute("aria-label", "Pay with Google Pay");
              googlePayButton.current.appendChild(button);
            }
          }
        } catch {
          // Google Pay may be unavailable in this browser; continue rendering other methods.
        }
      }

      if (isEligible.card && guestCardButton.current) {
        const container = document.createElement("paypal-basic-card-container");
        container.className = "block w-full";
        const button = document.createElement("paypal-basic-card-button");
        button.setAttribute("aria-label", "Pay by card through PayPal");
        button.setAttribute("type", "pay");
        const session = await sdk.createPayPalGuestOneTimePaymentSession({
          onApprove: async ({ orderId }) => { await captureOrder(orderId); },
          onComplete: () => setMessage("Payment confirmed. Thank you for supporting Farm Lift International."),
          onCancel: () => setMessage("Card checkout was cancelled. You can choose another payment method."),
          onError: () => setMessage("Card checkout could not be completed. Please try again."),
          onWarn: () => setMessage("Please review your card details and try again."),
        });
        button.addEventListener("click", () => {
          void session.start({ presentationMode: "auto", targetElement: button }, createOrder(amountMinor)).catch(() => {
            setMessage("Card checkout could not be started. Please try another available method.");
          });
        });
        container.appendChild(button);
        guestCardButton.current.appendChild(container);
      }

      if (isEligible.advanced_cards && cardFields.current) {
        const session = sdk.createCardFieldsOneTimePaymentSession();
        cardSession.current = session;
        for (const [type, placeholder, id] of [
          ["number", "Card number", "paypal-card-fields-number"],
          ["expiry", "MM/YY", "paypal-card-fields-expiry"],
          ["cvv", "CVV", "paypal-card-fields-cvv"],
        ] as const) {
          const mount = document.createElement("div");
          mount.id = id;
          mount.className = "min-h-12 w-full rounded-md border border-border bg-white px-3 py-2";
          const field = session.createCardFieldsComponent({ type, placeholder });
          mount.appendChild(field);
          cardFields.current.appendChild(mount);
        }
        setCardFieldsEligible(true);
      }

      if (!cancelled) {
        setLoading(false);
        setMessage(available.length > 1
          ? "PayPal and other eligible methods are shown below."
          : available.length === 1 && available[0] === "paypal"
            ? "PayPal is currently the only eligible method for your account and location. Additional methods appear when PayPal makes them eligible."
            : available.length === 0
              ? "No payment method is currently eligible. You can try the secure PayPal fallback below."
              : `${available.length} secure payment option is available below.`);
      }
    }

    void initialize().catch((error: unknown) => {
      if (!cancelled) {
        setLoading(false);
        const candidate = error && typeof error === "object" && "code" in error ? error.code : undefined;
        const errorCode = typeof candidate === "string" && /^[A-Za-z0-9_.-]{1,80}$/.test(candidate)
          ? candidate
          : error instanceof Error ? error.name : "unknown";
        setSdkErrorCode(`${initializationStage}:${errorCode}`);
        setMessage("PayPal checkout could not load its available methods. You can try the secure PayPal fallback below.");
      }
    });
    return () => {
      cancelled = true;
      for (const container of containers) container.current?.replaceChildren();
      cardSession.current = null;
    };
  }, [amountMinor, amountValid, clientId, mode]);

  async function submitCard(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const session = cardSession.current;
    if (!session || !amountValid) return;
    setLoading(true);
    setMessage("Submitting card payment securely through PayPal…");
    try {
      const { orderId } = await createOrder(amountMinor);
      const result = await session.submit(orderId);
      if (result.state !== "succeeded" || !result.data.orderId) {
        setMessage(result.state === "canceled" ? "Card verification was cancelled. You can retry." : "Card details could not be validated. Please review them and retry.");
        return;
      }
      await captureOrder(result.data.orderId);
      setMessage("Payment confirmed. Thank you for supporting Farm Lift International.");
    } catch {
      setMessage("Card payment could not be completed. Please try another available method.");
    } finally {
      setLoading(false);
    }
  }

  async function submitRedirect(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!amountValid || redirectBusy) return;
    setRedirectBusy(true);
    setMessage("Connecting to secure PayPal checkout…");
    try {
      await createRedirectCheckout(amountMinor);
    } catch {
      setMessage("PayPal checkout could not be started. Please try again shortly.");
      setRedirectBusy(false);
    }
  }

  return <div className="mt-6 space-y-4">
    <fieldset disabled={loading}>
      <legend className="mb-2 text-sm font-semibold">Choose an amount (USD)</legend>
      <div className="flex flex-wrap gap-2">
        {presets.map((minor) => <label key={minor} className="cursor-pointer rounded border border-border px-3 py-2 text-sm">
          <input className="mr-2" type="radio" name="paypal-v6-amount" checked={!otherAmount && amount === minor} onChange={() => { setOtherAmount(""); setAmount(minor); }} />
          ${(minor / 100).toFixed(0)}
        </label>)}
      </div>
      <label className="mt-3 block text-sm">Other amount (USD)
        <input className="mt-1 block rounded border border-border px-3 py-2" type="number" min="1" max="1000" step="0.01" value={otherAmount} onChange={(event) => setOtherAmount(event.target.value)} placeholder="Optional" />
      </label>
    </fieldset>
    <div className="flex flex-col gap-3" role="group" aria-label="Available PayPal payment methods">
      <div ref={paypalButton} />
      <div ref={payLaterButton} />
      <div ref={creditButton} />
      <div ref={venmoButton} />
      <div ref={applePayButton} />
      <div ref={googlePayButton} />
      <div ref={guestCardButton} />
      <section hidden={!cardFieldsEligible} aria-label="Pay by card">
        <div ref={cardFields} className="grid gap-3" />
        <form onSubmit={submitCard} className="mt-3">
          <button id="pay-button" type="submit" disabled={loading} className="min-h-12 w-full rounded-md border border-border bg-white px-4 font-semibold text-textdark hover:bg-ivory disabled:opacity-50">Pay by card</button>
        </form>
      </section>
    </div>
    <form onSubmit={submitRedirect} className="border-t border-border pt-4">
      <button type="submit" disabled={loading || redirectBusy || !amountValid} className="min-h-12 w-full rounded-md border border-forest px-4 font-semibold text-forest hover:bg-ivory disabled:opacity-50">
        {redirectBusy ? "Connecting…" : "Continue with PayPal checkout"}
      </button>
      <p className="mt-2 text-xs text-textmuted">Use this secure PayPal redirect if the payment options above do not open.</p>
    </form>
    <p role="status" aria-live="polite" data-sdk-error-code={sdkErrorCode || undefined} className="text-sm text-textmuted">{message}</p>
    {mode === "sandbox" && <p className="text-sm text-textmuted">Sandbox test mode — no real money moves.</p>}
  </div>;
}
