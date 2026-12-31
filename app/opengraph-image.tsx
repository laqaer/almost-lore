import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { ogImage } from "@/lib/metadata";

export const dynamic = "force-static";
export const alt = ogImage.alt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const cover = await readFile(
    path.join(process.cwd(), "public/images/stories/caroline-affair.jpg"),
  );
  return new ImageResponse(
    (
      <div style={{
        display: "flex", width: "100%", height: "100%",
        background: "#122f26", color: "#faf7ec",
      }}>
        {/* Satori renders the local illustration at build time. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/jpeg;base64,${cover.toString("base64")}`}
          alt=""
          width={810}
          height={630}
          style={{ position: "absolute", right: 0, objectFit: "cover" }}
        />
        <div style={{
          display: "flex", width: "100%", flexDirection: "column",
          justifyContent: "space-between", padding: "52px 62px",
          backgroundImage: "linear-gradient(90deg, #122f26 0%, #122f26 32%, rgba(18,47,38,0.9) 40%, rgba(18,47,38,0) 73%)",
        }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 38, letterSpacing: "-1.5px" }}>
            <div style={{ width: 35, height: 4, background: "#edb279", marginRight: 18 }} />
            Almost Lore
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 81, lineHeight: 1.04, letterSpacing: "-4px" }}>
            <div>Strange history,</div>
            <div>told from</div>
            <div style={{ color: "#ffdda6" }}>the records.</div>
          </div>
          <div style={{ display: "flex", color: "#d2dece", fontSize: 22, letterSpacing: "3px" }}>
            ALMOSTLORE.COM
          </div>
        </div>
      </div>
    ),
    size,
  );
}
