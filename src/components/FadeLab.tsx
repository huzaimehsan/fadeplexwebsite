"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Component, useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { cuts, START, textureNames, type Person, type Texture } from "@/lib/hair/cuts";
import { useReducedMotion } from "@/lib/motion";
import type { Look } from "./HeadScene";

const HeadScene = dynamic(() => import("./HeadScene"), { ssr: false });

class Quiet extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

const people: { id: Person; label: string }[] = [{ id: "women", label: "Women" }, { id: "men", label: "Men" }];
const textures = Object.keys(textureNames) as Texture[];

const facing = (deg: number) =>
  Math.abs(deg) < 12 ? "Facing forward" : `${Math.abs(deg) > 72 ? "Side view" : "Turned"}, ${deg > 0 ? "right" : "left"} side showing`;

type Props = { start?: Person; title?: string; lead?: string };

/** An interactive 3D guide to cuts for women and men. The head turns 180 degrees, from one side to the other. */
export function FadeLab({ start = "women", title = "Know what to ask for", lead = "Pick a cut and a hair texture, then turn the head from one side to the other." }: Props) {
  const [look, setLook] = useState<Look>({ person: start, cut: start === "women" ? "bob" : "mid-fade", texture: start === "women" ? "wavy" : "coily" });
  const [deg, setDeg] = useState(START);
  const turn = useRef(START);
  const drag = useRef<{ x: number; from: number } | null>(null);
  const [load, setLoad] = useState(false);
  const [state, setState] = useState<"idle" | "ready" | "failed">("idle");
  const stage = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const onReady = useCallback(() => setState("ready"), []);
  const onError = useCallback(() => setState("failed"), []);

  const list = cuts[look.person];
  const cut = list.find((c) => c.id === look.cut) ?? list[0];
  const name = cut.name.toLowerCase();

  const rotate = (d: number) => { const v = Math.max(-90, Math.min(90, d)); turn.current = v; setDeg(Math.round(v * 2) / 2); };
  const choose = (person: Person, id: string) => setLook((l) => {
    const c = cuts[person].find((x) => x.id === id) ?? cuts[person][0];
    const texture = !c.textures.length || c.textures.includes(l.texture) ? l.texture : c.textures[c.textures.length - 1];
    return { person, cut: c.id, texture };
  });
  const swap = (person: Person) => choose(person, cuts[person].some((c) => c.id === look.cut) ? look.cut : person === "women" ? "bob" : "mid-fade");

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const probe = document.createElement("canvas").getContext("webgl2");
    if (!probe || typeof DecompressionStream === "undefined") { setState("failed"); return; }
    probe.getExtension("WEBGL_lose_context")?.loseContext();
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setLoad(true); near.disconnect(); } }, { rootMargin: "600px" });
    near.observe(el);
    return () => near.disconnect();
  }, []);

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (state !== "ready" || e.button) return;
    drag.current = { x: e.clientX, from: turn.current };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    rotate(drag.current.from + ((e.clientX - drag.current.x) / e.currentTarget.clientWidth) * 200);
  };
  const up = () => { drag.current = null; };

  return (
    <section id="cuts" className="relative overflow-hidden bg-black py-20 lg:py-0">
      <div className="wrap relative grid items-center gap-8 lg:min-h-[min(100vh,62rem)] lg:grid-cols-[1fr_1.2fr] lg:gap-10">
        <div className="relative z-10 lg:py-24">
          <h2 className="title">{title}</h2>
          <p className="lead mt-5 max-w-md">{lead}</p>

          <fieldset className="mt-8">
            <legend className="sr-only">Show cuts for</legend>
            <div className="inline-flex rounded-full border border-line bg-card p-1">
              {people.map((p) => (
                <button key={p.id} type="button" aria-pressed={look.person === p.id} onClick={() => swap(p.id)} className="min-h-11 rounded-full px-7 font-semibold transition-colors aria-pressed:bg-lime aria-pressed:text-black">{p.label}</button>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-7">
            <legend className="font-semibold">Cut</legend>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {list.map((c) => (
                <button key={c.id} type="button" className="chip" aria-pressed={cut.id === c.id} onClick={() => choose(look.person, c.id)}>{c.name}</button>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-6">
            <legend className="font-semibold">Hair texture</legend>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {textures.map((t) => (
                <button key={t} type="button" className="chip disabled:opacity-40" disabled={!cut.textures.includes(t)} aria-pressed={cut.textures.includes(t) && look.texture === t} onClick={() => setLook((l) => ({ ...l, texture: t }))}>{textureNames[t]}</button>
              ))}
            </div>
          </fieldset>
          <div aria-live="polite" className="mt-8 min-h-32 max-w-md border-l-2 border-lime pl-5 text-lg leading-snug">
            <p>{cut.text}</p>
            <p className="mt-2 text-soft">{cut.ask}</p>
          </div>
        </div>

        <div className="max-lg:order-first">
          <div
            ref={stage}
            role="img"
            aria-label={state === "failed" ? "3D head with a wavy bob" : `3D head showing a ${name}${cut.textures.length ? ` on ${look.texture} hair` : ""}`}
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
            className={`relative -mx-5 aspect-square max-h-[86vh] [mask-image:linear-gradient(#000_84%,transparent)] touch-pan-y select-none lg:mx-0 lg:-mr-12 ${state === "ready" ? "cursor-grab active:cursor-grabbing" : ""}`}
          >
            <Image src="/media/head-3d.webp" alt="" fill draggable={false} sizes="(min-width: 1024px) 52vw, 100vw" className={`object-contain transition-opacity duration-700 ${state === "ready" ? "opacity-0" : ""}`} />
            {load && state !== "failed" && (
              <div className={`absolute inset-0 transition-opacity duration-700 ${state === "ready" ? "" : "opacity-0"}`}>
                <Quiet onError={onError}><HeadScene look={look} turn={deg} still={reduced} onReady={onReady} onError={onError} /></Quiet>
              </div>
            )}
          </div>
          {state !== "failed" && (
            <label className="mx-auto mt-2 block max-w-sm text-center text-[0.9688rem] text-soft">
              Drag to turn the head
              <input type="range" min={-90} max={90} step={1} value={deg} aria-valuetext={facing(deg)} onChange={(e) => rotate(Number(e.target.value))} className="turn mt-2 w-full" />
            </label>
          )}
        </div>
      </div>
    </section>
  );
}
