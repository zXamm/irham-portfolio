import { useEffect, useRef } from "react";

const STAGE_W = 760;
const STAGE_H = 720;
const ANCHOR_X = STAGE_W / 2;
const ANCHOR_Y = -14;
const NUM_NODES = 8;
const SEG_LEN = 32; // Rest strap length = 7 * 32 = 224px
const REST_LEN = (NUM_NODES - 1) * SEG_LEN;
const MAX_PULL = REST_LEN * 1.65; // Allows elastic downward & sideways pull

function buildSmoothPath(nodes) {
    let d = `M ${nodes[0].x.toFixed(1)} ${nodes[0].y.toFixed(1)}`;
    for (let i = 1; i < nodes.length - 1; i++) {
        const midX = (nodes[i].x + nodes[i + 1].x) / 2;
        const midY = (nodes[i].y + nodes[i + 1].y) / 2;
        d += ` Q ${nodes[i].x.toFixed(1)} ${nodes[i].y.toFixed(1)} ${midX.toFixed(1)} ${midY.toFixed(1)}`;
    }
    const last = nodes[nodes.length - 1];
    d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
    return d;
}

export default function LanyardCard() {
    const stageRef = useRef(null);
    const strapPathRef = useRef(null);
    const strapHighlightRef = useRef(null);
    const textCurveRef = useRef(null);
    const cardRef = useRef(null);

    const dragRef = useRef({
        active: false,
        pointerId: null,
        targetX: ANCHOR_X,
        targetY: ANCHOR_Y + REST_LEN,
        offsetX: 0,
        offsetY: 0,
    });

    useEffect(() => {
        // Start compressed near top so it drops in quickly with a natural bounce
        const nodes = Array.from({ length: NUM_NODES }, (_, i) => ({
            x: ANCHOR_X + i * 5,
            y: ANCHOR_Y + i * 10,
            oldX: ANCHOR_X + i * 5,
            oldY: ANCHOR_Y + i * 10 - 2.5,
        }));

        let smoothRotZ = 0;
        let smoothRotY = 0;
        let smoothRotX = 0;
        let animId;
        let lastTime = performance.now();
        let accumulator = 0;
        const FIXED_STEP = 1000 / 60;

        const runPhysicsStep = (now) => {
            const drag = dragRef.current;

            // 1. Verlet integration with crisp gravity (fixed 60Hz step)
            for (let i = 1; i < NUM_NODES; i++) {
                const n = nodes[i];

                if (drag.active && i === NUM_NODES - 1) {
                    const prevX = n.x;
                    const prevY = n.y;
                    n.x += (drag.targetX - n.x) * 0.55;
                    n.y += (drag.targetY - n.y) * 0.55;
                    // Preserve flick velocity on release
                    n.oldX = prevX + (n.x - prevX) * 0.3;
                    n.oldY = prevY + (n.y - prevY) * 0.3;
                    continue;
                }

                const vx = (n.x - n.oldX) * 0.978;
                const vy = (n.y - n.oldY) * 0.978;
                n.oldX = n.x;
                n.oldY = n.y;

                // Gentle ambient sway when idle
                const breeze =
                    !drag.active && i === NUM_NODES - 1
                        ? Math.sin(now * 0.0018) * 0.08
                        : 0;

                n.x += vx + breeze;
                n.y += vy + 1.85; // Fast, natural gravity
            }

            // 2. Clamp maximum pull distance so it feels taut & elastic
            if (drag.active) {
                const last = nodes[NUM_NODES - 1];
                const dxA = last.x - ANCHOR_X;
                const dyA = last.y - ANCHOR_Y;
                const distA = Math.hypot(dxA, dyA) || 1;
                if (distA > MAX_PULL) {
                    last.x = ANCHOR_X + (dxA / distA) * MAX_PULL;
                    last.y = ANCHOR_Y + (dyA / distA) * MAX_PULL;
                }
            }

            // Dynamically stretch segment length slightly while pulling
            const lastNode = nodes[NUM_NODES - 1];
            const pullDist = Math.hypot(lastNode.x - ANCHOR_X, lastNode.y - ANCHOR_Y);
            const currentSegLen =
                drag.active && pullDist > REST_LEN
                    ? pullDist / (NUM_NODES - 1)
                    : SEG_LEN;

            // 3. Relax rope constraints
            for (let iter = 0; iter < 12; iter++) {
                nodes[0].x = ANCHOR_X;
                nodes[0].y = ANCHOR_Y;

                for (let i = 0; i < NUM_NODES - 1; i++) {
                    const a = nodes[i];
                    const b = nodes[i + 1];
                    const dx = b.x - a.x;
                    const dy = b.y - a.y;
                    const dist = Math.hypot(dx, dy) || 0.0001;
                    const diff = (dist - currentSegLen) / dist;

                    if (i === 0) {
                        b.x -= dx * diff;
                        b.y -= dy * diff;
                    } else if (drag.active && i + 1 === NUM_NODES - 1) {
                        a.x += dx * diff;
                        a.y += dy * diff;
                    } else {
                        a.x += dx * diff * 0.5;
                        a.y += dy * diff * 0.5;
                        b.x -= dx * diff * 0.5;
                        b.y -= dy * diff * 0.5;
                    }
                }
            }
        };

        const renderLoop = (now) => {
            const elapsed = Math.min(now - lastTime, 50);
            lastTime = now;
            accumulator += elapsed;

            while (accumulator >= FIXED_STEP) {
                runPhysicsStep(now);
                accumulator -= FIXED_STEP;
            }

            // Update curved SVG strap
            const pathD = buildSmoothPath(nodes);
            if (strapPathRef.current) strapPathRef.current.setAttribute("d", pathD);
            if (strapHighlightRef.current)
                strapHighlightRef.current.setAttribute("d", pathD);
            if (textCurveRef.current) textCurveRef.current.setAttribute("d", pathD);

            // Update badge position & 3D tilt
            const last = nodes[NUM_NODES - 1];
            const prev = nodes[NUM_NODES - 2];
            const vx = last.x - last.oldX;
            const vy = last.y - last.oldY;

            const strapAngleDeg =
                (-Math.atan2(last.x - prev.x, last.y - prev.y) * 180) / Math.PI;
            const targetRotZ = Math.max(-40, Math.min(40, strapAngleDeg));
            const targetRotY = Math.max(-30, Math.min(30, vx * 1.8));
            const targetRotX = Math.max(-20, Math.min(20, -vy * 1.2));

            smoothRotZ += (targetRotZ - smoothRotZ) * 0.22;
            smoothRotY += (targetRotY - smoothRotY) * 0.16;
            smoothRotX += (targetRotX - smoothRotX) * 0.16;

            if (cardRef.current) {
                cardRef.current.style.transform = `translate3d(${last.x}px, ${last.y}px, 0) translate(-50%, -6px) perspective(1000px) rotateZ(${smoothRotZ.toFixed(2)}deg) rotateY(${smoothRotY.toFixed(2)}deg) rotateX(${smoothRotX.toFixed(2)}deg)`;
            }

            animId = requestAnimationFrame(renderLoop);
        };

        animId = requestAnimationFrame(renderLoop);
        return () => cancelAnimationFrame(animId);
    }, []);

    const handlePointerDown = (e) => {
        if (!stageRef.current || !cardRef.current) return;
        e.preventDefault();
        e.currentTarget.setPointerCapture(e.pointerId);

        const stageRect = stageRef.current.getBoundingClientRect();
        const cardRect = cardRef.current.getBoundingClientRect();
        const pointerX = e.clientX - stageRect.left;
        const pointerY = e.clientY - stageRect.top;
        const cardTopCenterX = cardRect.left + cardRect.width / 2 - stageRect.left;
        const cardTopY = cardRect.top - stageRect.top;

        dragRef.current = {
            active: true,
            pointerId: e.pointerId,
            targetX: cardTopCenterX,
            targetY: cardTopY,
            offsetX: pointerX - cardTopCenterX,
            offsetY: pointerY - cardTopY,
        };
    };

    const handlePointerMove = (e) => {
        if (!dragRef.current.active || !stageRef.current) return;
        const rect = stageRef.current.getBoundingClientRect();
        dragRef.current.targetX = e.clientX - rect.left - dragRef.current.offsetX;
        dragRef.current.targetY = Math.max(
            30,
            e.clientY - rect.top - dragRef.current.offsetY
        );
    };

    const handlePointerUp = (e) => {
        if (dragRef.current.active) {
            dragRef.current.active = false;
            if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                e.currentTarget.releasePointerCapture(e.pointerId);
            }
        }
    };

    return (
        <div
            ref={stageRef}
            className="pointer-events-none relative select-none"
            style={{ width: STAGE_W, height: STAGE_H }}
        >
            {/* Smooth Curved SVG Lanyard Strap */}
            <svg
                width={STAGE_W}
                height={STAGE_H}
                viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
                className="pointer-events-none absolute inset-0 overflow-visible"
            >
                <defs>
                    <path id="lanyardTextPath" ref={textCurveRef} d="" fill="none" />
                    <filter
                        id="strapShadow"
                        filterUnits="userSpaceOnUse"
                        x="0"
                        y="0"
                        width={STAGE_W}
                        height={STAGE_H}
                    >
                        <feDropShadow
                            dx="0"
                            dy="8"
                            stdDeviation="6"
                            floodColor="#000000"
                            floodOpacity="0.22"
                        />
                    </filter>

                </defs>

                <path
                    ref={strapPathRef}
                    fill="none"
                    stroke="#141414"
                    strokeWidth="32"
                    strokeLinecap="butt"
                    strokeLinejoin="round"
                    filter="url(#strapShadow)"
                />

                <path
                    ref={strapHighlightRef}
                    fill="none"
                    stroke="rgba(255,255,255,0.07)"
                    strokeWidth="16"
                    strokeLinecap="butt"
                    strokeLinejoin="round"
                />

                <text
                    fill="rgba(255,255,255,0.65)"
                    fontSize="9"
                    fontWeight="700"
                    letterSpacing="3.5"
                    dominantBaseline="central"
                >
                    <textPath
                        href="#lanyardTextPath"
                        startOffset="50%"
                        textAnchor="middle"
                    >
                        IRHAM DEV • USM • PENANG
                    </textPath>
                </text>
            </svg>

            {/* Clasp + Interactive ID Card */}
            <div
                ref={cardRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                style={{ transformOrigin: "top center", touchAction: "none" }}
                className="pointer-events-auto absolute top-0 left-0 flex flex-col items-center cursor-grab active:cursor-grabbing outline-none"
            >
                {/* Metallic Clasp */}
                <div className="relative z-10 flex flex-col items-center">
                    <div className="h-3.5 w-11 rounded-sm bg-gradient-to-b from-neutral-200 via-neutral-400 to-neutral-600 shadow" />
                    <div className="h-5 w-4 rounded-b-full border-2 border-neutral-400 bg-neutral-200 shadow-inner" />
                </div>

                {/* ID Badge Card */}
                <div className="relative -mt-2 w-[265px] sm:w-[290px] overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-b from-[#0f2b36] via-[#0b1f2a] to-[#07111a] p-4 text-white shadow-[0_30px_70px_rgba(0,0,0,0.38)]">
                    <div className="mx-auto mb-3 h-2.5 w-12 rounded-full bg-white/15 border border-white/20" />

                    <div className="flex items-center justify-between text-[10px] font-semibold tracking-widest text-cyan-300/80 uppercase">
                        <span>USM • CS</span>
                        <span>ID 2026</span>
                    </div>

                    <div className="relative mt-2.5 h-60 w-full overflow-hidden rounded-xl bg-gradient-to-b from-teal-500/30 via-cyan-600/20 to-transparent border border-white/10">
                        <img
                            src="/portrait-2.jpg"
                            alt="Muhammad Irham bin Zainal"
                            draggable={false}
                            className="h-full w-full object-cover object-top"
                        />
                    </div>

                    <div className="mt-3.5 text-center">
                        <h3 className="text-lg font-extrabold tracking-tight text-white leading-snug">
                            Muhammad Irham bin Zainal
                        </h3>
                        <p className="mt-0.5 text-[10px] font-semibold tracking-widest text-cyan-300 uppercase">
                            Computing Infrastructure
                        </p>
                    </div>

                    <div className="mt-3.5 flex items-center justify-between border-t border-white/10 pt-2.5 text-[10px] text-neutral-400">
                        <span>PENANG, MY</span>
                        <span className="flex items-center gap-1 text-emerald-400">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            INTERNSHIP 2027
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
