"use client";

import React, { useEffect, useId, useState } from "react";
import mermaid from "mermaid";

interface MermaidDiagramProps {
  chart: string;
  caption?: string;
}

let mermaidInitialized = false;

export function MermaidDiagram({ chart, caption }: MermaidDiagramProps) {
  const uniqueId = useId().replace(/:/g, "");
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function renderChart() {
      try {
        if (!mermaidInitialized) {
          mermaid.initialize({
            startOnLoad: false,
            theme: "base",
            securityLevel: "loose",
            fontFamily: "var(--font-jetbrains-mono), monospace",
            themeVariables: {
              darkMode: true,
              background: "#121A2B",
              primaryColor: "#172033",
              primaryTextColor: "#E8ECF4",
              primaryBorderColor: "#60A5FA",
              secondaryColor: "#172033",
              secondaryTextColor: "#E8ECF4",
              secondaryBorderColor: "#60A5FA",
              tertiaryColor: "#172033",
              lineColor: "#60A5FA",
              textColor: "#E8ECF4",
              edgeLabelBackground: "#121A2B",
              nodeBorder: "#60A5FA",
              clusterBkg: "#121A2B",
              clusterBorder: "#26324A",
              fontSize: "13px",
            },
          });
          mermaidInitialized = true;
        }

        const { svg: renderedSvg } = await mermaid.render(
          `mermaid-${uniqueId}`,
          chart
        );
        if (!cancelled) {
          setSvg(renderedSvg);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to render diagram"
          );
        }
      }
    }

    renderChart();

    return () => {
      cancelled = true;
    };
  }, [chart, uniqueId]);

  return (
    <div className="flex flex-col rounded-xl border border-white/[0.08] bg-[#0B0F19]/90 p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between border-b border-white/[0.06] pb-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="font-mono text-xs text-[#9CA3AF]">
            system-architecture.mmd
          </span>
        </div>
        <span className="rounded border border-[#243044] bg-[#111827] px-2.5 py-0.5 font-mono text-xs text-[#3B82F6]">
          Mermaid.js
        </span>
      </div>

      {error ? (
        <pre className="overflow-x-auto rounded-lg bg-[#111827] p-3 font-mono text-xs text-red-400">
          {chart}
        </pre>
      ) : svg ? (
        <div
          className="flex min-h-[220px] items-center justify-center overflow-x-auto py-2 [&_svg]:max-w-full [&_svg]:h-auto"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <div className="flex min-h-[220px] items-center justify-center font-mono text-xs text-[#9CA3AF]">
          Rendering architecture graph...
        </div>
      )}

      {caption && (
        <p className="mt-3 border-t border-white/[0.06] pt-2.5 font-mono text-xs text-[#9CA3AF]">
          {caption}
        </p>
      )}
    </div>
  );
}
