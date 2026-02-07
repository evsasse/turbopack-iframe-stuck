"use client";

import { Suspense, lazy } from "react";
import dynamic from "next/dynamic";
import IframePortal from "@/components/IframePortal";
import StaticHelloWorld from "@/components/HelloWorld";

// Dynamic import via next/dynamic
const DynamicHello = dynamic(() => import("@/components/HelloWorld"), {
  ssr: false,
  loading: () => <p>Loading (next/dynamic)...</p>,
});

// Dynamic import via React.lazy
const LazyHello = lazy(() => import("@/components/HelloWorld"));

export default function Home() {
  return (
    <main style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h1>Turbopack iframe portal dynamic import bug</h1>

      <section style={{ marginBottom: 40 }}>
        <h2>1. Outside iframe (works fine)</h2>
        <DynamicHello />
        <Suspense fallback={<p>Loading (React.lazy)...</p>}>
          <LazyHello />
        </Suspense>
      </section>

      <section style={{ marginBottom: 40 }}>
        <h2>2. Inside iframe portal — static import (works fine)</h2>
        <IframePortal>
          <StaticHelloWorld />
        </IframePortal>
      </section>

      <section style={{ marginBottom: 40 }}>
        <h2>3. Inside iframe portal — next/dynamic (HANGS with Turbopack)</h2>
        <IframePortal>
          <DynamicHello />
        </IframePortal>
      </section>

      <section>
        <h2>4. Inside iframe portal — React.lazy (HANGS with Turbopack)</h2>
        <IframePortal>
          <Suspense fallback={<p>Loading (React.lazy)...</p>}>
            <LazyHello />
          </Suspense>
        </IframePortal>
      </section>
    </main>
  );
}
