"use client";

import { useCallback, useRef, useState } from "react";

export function GuideFrame({ src, title }: { src: string; title: string }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(900);

  const measure = useCallback(() => {
    const document = frame.current?.contentDocument;
    if (!document) return;
    const update = () => setHeight(Math.max(900, document.documentElement.scrollHeight));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(document.documentElement);
    document.querySelectorAll("img").forEach((image) => image.addEventListener("load", update));
    window.setTimeout(() => observer.disconnect(), 30000);
  }, []);

  return <iframe ref={frame} title={title} src={src} onLoad={measure} sandbox="allow-same-origin" className="block w-full border-0 bg-[#fbfaf4]" style={{ height }} />;
}
