import {
  useEffect,
  useEffectEvent,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type Ref,
} from "react";
import { PageSpinner } from "@/components/page-spinner";
import type { FromFrame, ToFrame } from "@/lib/editor/messages";

export type Device = "desktop" | "mobile";

/** Where the page sits in the canvas, so the toolbar can float over it. */
export type Placement = {
  canvas: { width: number; height: number };
  page: { left: number; top: number; width: number; height: number };
  scale: number;
};

export type CanvasHandle = {
  post: (message: ToFrame) => void;
  /** Moves the keyboard into the page, for typing. */
  focus: () => void;
};

const widths: Record<Device, number> = { desktop: 1200, mobile: 390 };
const phoneHeight = 844;
const loadTimeout = 10_000;

function place(canvas: { width: number; height: number }, device: Device): Placement {
  const margin = canvas.width < 700 ? 12 : 32;
  const scale = Math.min(1, (canvas.width - margin * 2) / widths[device]);
  const room = Math.max(200, canvas.height - margin * 2);
  const width = widths[device] * scale;
  const height = device === "mobile" ? Math.min(room, phoneHeight * scale) : room;
  return {
    canvas,
    scale,
    page: { left: (canvas.width - width) / 2, top: margin, width, height },
  };
}

/** Shows the page at a real screen width, scaled to fit. */
export function Canvas({ ref, frameDocument, device, onMessage, empty, children }: {
  ref: Ref<CanvasHandle>;
  /** The empty page that our script fills. */
  frameDocument: string;
  device: Device;
  onMessage: (message: FromFrame) => void;
  /** Shown instead of the page when there's nothing on it. */
  empty: ReactNode;
  /** Floats over the page. */
  children: (placement: Placement) => ReactNode;
}) {
  const canvas = useRef<HTMLElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  const placement = size && place(size, device);
  const scale = placement?.scale ?? 1;

  // The frame has no origin of its own, so there's none to name here.
  const post = (message: ToFrame) => frame.current?.contentWindow?.postMessage(message, "*");

  useImperativeHandle(ref, () => ({ post, focus: () => frame.current?.focus() }));

  const receive = useEffectEvent((event: MessageEvent) => {
    if (!frame.current || event.source !== frame.current.contentWindow) return;
    const message = event.data as FromFrame;
    if (message.type === "ready") {
      setStatus("ready");
      post({ type: "scale", scale });
    }
    onMessage(message);
  });

  // A layout effect, so it's listening before the frame has loaded.
  useLayoutEffect(() => {
    const listen = (event: MessageEvent) => receive(event);
    window.addEventListener("message", listen);
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0) setSize({ width, height });
    });
    if (canvas.current) observer.observe(canvas.current);
    return () => {
      window.removeEventListener("message", listen);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(
      () => setStatus((now) => (now === "loading" ? "failed" : now)),
      loadTimeout,
    );
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => post({ type: "scale", scale }), [scale]);

  return (
    <main
      ref={canvas}
      className="relative min-w-0 flex-1 overflow-clip bg-[radial-gradient(90%_55%_at_50%_118%,rgba(71,224,123,.36)_0%,rgba(30,120,60,.16)_35%,transparent_62%),linear-gradient(180deg,#030d07_0%,#061a0d_100%)]"
    >
      {/* `clip`, not `hidden`: revealing something in the frame could scroll a hidden box out of place. */}
      {placement && (
        <div
          className="absolute overflow-clip rounded-[10px] bg-white shadow-[0_0_0_1px_rgba(255,255,255,.08),0_30px_70px_-30px_rgba(0,0,0,.85),0_0_90px_-30px_rgba(71,224,123,.45)]"
          style={placement.page}
        >
          {/* `allow-scripts` without `allow-same-origin`: our script runs, but can't reach this page. */}
          <iframe
            ref={frame}
            title="Your page. Press Enter to select the text, and the arrow keys to move."
            sandbox="allow-scripts"
            srcDoc={frameDocument}
            className="block origin-top-left border-0"
            style={{
              width: widths[device],
              height: placement.page.height / scale,
              transform: `scale(${scale})`,
            }}
          />
          {(status !== "ready" || empty) && (
            <div className="absolute inset-0 flex flex-col bg-panel text-center">
              {status === "loading" && <PageSpinner />}
              {status === "failed" && (
                <p role="alert" className="m-auto max-w-80 p-6 text-pale-muted">
                  The preview didn’t load. Check your connection, then reload the page.
                </p>
              )}
              {status === "ready" && <div className="m-auto max-w-80 p-6">{empty}</div>}
            </div>
          )}
        </div>
      )}
      {placement && status === "ready" && children(placement)}
    </main>
  );
}
