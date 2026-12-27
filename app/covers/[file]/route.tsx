import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { THEMES, themeFor } from "@/lib/covers";
import { getPost, getPosts } from "@/lib/blog";

type Params = { file: string };

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getPosts().map((p) => ({ file: `${p.slug}.png` }));
}

const root = process.cwd();

function font(weight: 700 | 800) {
  return {
    name: "Roboto",
    weight,
    data: fs.readFileSync(
      path.join(root, `node_modules/@fontsource/roboto/files/roboto-latin-${weight}-normal.woff`)
    ),
  };
}

export async function GET(_: Request, { params }: { params: Promise<Params> }) {
  const post = getPost((await params).file.replace(/\.png$/, ""));
  if (!post) return new Response(null, { status: 404 });

  const theme = themeFor(post.tags[0]);
  const color = THEMES[theme];
  const art = fs.readFileSync(path.join(root, "public/images/covers/art", `${theme}.jpg`));
  const title = post.coverTitle;
  const fontSize = title.length > 60 ? 50 : title.length > 44 ? 56 : 62;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", fontFamily: "Roboto" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          src={`data:image/jpeg;base64,${art.toString("base64")}`}
          width={1200}
          height={630}
          style={{ position: "absolute", top: 0, left: 0 }}
        />
        <div
          style={{
            position: "absolute",
            top: 166,
            left: 64,
            fontSize: 13,
            fontWeight: 700,
            color,
            textTransform: "uppercase",
          }}
        >
          {post.tags[0] ?? "Blog"}
        </div>
        <div
          style={{
            position: "absolute",
            top: 232,
            left: 64,
            width: 620,
            fontSize,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.01em",
            color: "#fff",
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 566,
            left: 64,
            fontSize: 20,
            fontWeight: 700,
            color: "#fff",
          }}
        >
          mauroav.<span style={{ color }}>dev</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [font(700), font(800)] }
  );
}
