"use client";
import NodeGraph from "./NodeGraph";

// Folio, the invoice pipeline rebuilt as an application. Structure only:
// each step is its own Cloud Tasks hop, every status change goes through one
// lifecycle and lands in an event log. No client or vendor names.

const SP = 260;

const nodes = [
  { id: "intake", x: SP, y: 42, cat: "trigger", badge: "IN", title: "intake", sub: "mailbox · upload" },
  { id: "ocr", x: SP, y: 122, cat: "ocr", badge: "OC", title: "ocr", sub: "tiered · re-OCR escalation" },
  { id: "vendor", x: SP, y: 202, cat: "ai", badge: "VE", title: "extract vendor", sub: "claude on vertex" },
  { id: "match", x: SP, y: 282, cat: "store", badge: "VM", title: "match vendor", sub: "rules · trigram fuzzy" },
  { id: "fields", x: SP, y: 362, cat: "ai", badge: "FX", title: "extract fields", sub: "prompt + learned context", hot: true },
  { id: "review", x: SP, y: 442, cat: "ai", badge: "AR", title: "ai review", sub: "checks before a human" },
  { id: "route", x: SP, y: 522, cat: "switch", badge: "RT", title: "route", sub: "review · needs attention" },
  { id: "human", x: 120, y: 612, w: 170, cat: "util", badge: "RV", title: "reviewer", sub: "correct · approve" },
  { id: "learn", x: 400, y: 612, w: 170, cat: "graph", badge: "LN", title: "learning", sub: "corrections → prompts" },
  { id: "post", x: SP, y: 702, cat: "qbo", badge: "PO", title: "post", sub: "accounting system" },
];

const edges = [
  ["intake", "ocr"], ["ocr", "vendor"], ["vendor", "match"], ["match", "fields"],
  ["fields", "review"], ["review", "route"], ["route", "human"], ["human", "learn"],
  ["human", "post"],
];

const FolioDiagram = () => (
  <NodeGraph
    title="folio pipeline"
    subtitle="cloud tasks · lifecycle state machine"
    vb={{ w: 520, h: 750 }}
    nodes={nodes}
    edges={edges}
  />
);

export default FolioDiagram;
