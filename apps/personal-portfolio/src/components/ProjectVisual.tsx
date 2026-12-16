"use client";

import { Server, Cpu, Activity, Film, ShieldCheck, Database, Globe } from "lucide-react";

interface ProjectVisualProps {
  type: "multi-tenant" | "iot" | "capi" | "media";
}

export default function ProjectVisual({ type }: ProjectVisualProps) {
  if (type === "multi-tenant") {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-2xl border border-edge/80 bg-obsidian/90 p-4">
        <div className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-accent/25 blur-2xl" />
        <div className="flex items-center justify-between text-[11px] font-medium text-muted">
          <span className="inline-flex items-center gap-1.5 text-accent">
            <Server className="h-3.5 w-3.5" /> 4GB Linux VPS • Nginx + Docker
          </span>
          <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-semibold text-accent">
            RAM &lt; 3.2GB
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {["Plastid Interior", "Real Estate", "Heavy Construction", "Ankur Labs"].map(
            (brand) => (
              <div
                key={brand}
                className="flex items-center gap-1.5 rounded-lg border border-edge/80 bg-surface/90 px-2.5 py-1.5 text-[11px] text-ink"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span className="truncate">{brand}</span>
              </div>
            )
          )}
        </div>

        <div className="flex items-center justify-between rounded-lg border border-accent/30 bg-accent/10 px-3 py-1.5 text-[11px] text-ink">
          <span className="inline-flex items-center gap-1.5">
            <Database className="h-3.5 w-3.5 text-accent" />
            PayloadCMS + PostgreSQL + R2
          </span>
          <span className="font-semibold text-accent">95+ PSI</span>
        </div>
      </div>
    );
  }

  if (type === "iot") {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-2xl border border-edge/80 bg-obsidian/90 p-4">
        <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-accent/25 blur-2xl" />
        <div className="flex items-center justify-between text-[11px] text-muted">
          <span className="inline-flex items-center gap-1.5 text-accent">
            <Cpu className="h-3.5 w-3.5" /> MQTT Telemetry Broker
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-semibold text-accent">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
            24/7 LIVE
          </span>
        </div>

        {/* Simulated Grafana sparkline bars */}
        <div className="flex h-14 items-end gap-1.5 px-1">
          {[42, 65, 58, 82, 74, 90, 68, 95, 86, 78, 92, 88].map((val, idx) => (
            <div
              key={idx}
              className="flex-1 rounded-t-sm bg-gradient-to-t from-accent/25 to-accent/90"
              style={{ height: `${val}%` }}
            />
          ))}
        </div>

        <div className="flex items-center justify-between text-[11px] text-muted">
          <span className="inline-flex items-center gap-1 text-ink">
            <ShieldCheck className="h-3.5 w-3.5 text-accent" />
            bKash / SSLCommerz Idempotent Queue
          </span>
          <span className="font-semibold text-accent">0 Drops</span>
        </div>
      </div>
    );
  }

  if (type === "capi") {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-2xl border border-edge/80 bg-obsidian/90 p-4">
        <div className="pointer-events-none absolute -top-10 right-4 h-32 w-32 rounded-full bg-accent/25 blur-2xl" />
        <div className="flex items-center justify-between text-[11px] text-muted">
          <span className="inline-flex items-center gap-1.5 text-accent">
            <Activity className="h-3.5 w-3.5" /> Server-Side GTM + CAPI
          </span>
          <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-semibold text-accent">
            event_id Sync
          </span>
        </div>

        <div className="space-y-1.5 font-mono text-[11px]">
          <div className="flex items-center justify-between rounded-md border border-edge/80 bg-surface/90 px-2.5 py-1 text-ink">
            <span>Browser Pixel + Meta CAPI</span>
            <span className="text-accent">100% Match</span>
          </div>
          <div className="flex items-center justify-between rounded-md border border-edge/80 bg-surface/90 px-2.5 py-1 text-ink">
            <span>/sitemap.xml &amp; /llms.txt</span>
            <span className="text-accent">Indexed</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-muted">
          <span className="inline-flex items-center gap-1 text-ink">
            <Globe className="h-3.5 w-3.5 text-accent" />
            ChatGPT • Perplexity • Google
          </span>
          <span className="font-semibold text-accent">+20% Events</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-2xl border border-edge/80 bg-obsidian/90 p-4">
      <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-accent/25 blur-2xl" />
      <div className="flex items-center justify-between text-[11px] text-muted">
        <span className="inline-flex items-center gap-1.5 text-accent">
          <Film className="h-3.5 w-3.5" /> Visual Storytelling &amp; AI Video
        </span>
        <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-semibold text-accent">
          600K+ Views
        </span>
      </div>

      <div className="flex items-center justify-center gap-3 py-2">
        {["Short Film 01", "Short Film 02", "Google Flow AI"].map((label) => (
          <div
            key={label}
            className="flex flex-1 flex-col items-center justify-center rounded-xl border border-edge/80 bg-surface/90 px-2 py-3 text-center"
          >
            <div className="mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-accent/15 text-accent">
              <Film className="h-3.5 w-3.5" />
            </div>
            <span className="text-[10px] font-medium text-ink">{label}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-[11px] text-muted">
        <span>Co-Director • Screenwriter • Editor</span>
        <span className="font-semibold text-accent">YouTube</span>
      </div>
    </div>
  );
}
