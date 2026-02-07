"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

export default function IframePortal({ children }: { children: ReactNode }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [mountNode, setMountNode] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const onLoad = () => {
      const body = iframe.contentDocument?.body;
      if (body) {
        setMountNode(body);
      }
    };

    // srcDoc iframes fire load synchronously in some browsers
    if (iframe.contentDocument?.body) {
      setMountNode(iframe.contentDocument.body);
    } else {
      iframe.addEventListener("load", onLoad);
      return () => iframe.removeEventListener("load", onLoad);
    }
  }, []);

  return (
    <>
      <iframe
        ref={iframeRef}
        srcDoc="<!DOCTYPE html><html><head></head><body></body></html>"
        style={{ width: "100%", height: 400, border: "2px solid red" }}
      />
      {mountNode && createPortal(children, mountNode)}
    </>
  );
}
