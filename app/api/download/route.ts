import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const fileUrl = req.nextUrl.searchParams.get("url");
    const filenameParam = req.nextUrl.searchParams.get("filename") || "instagram-media";

    if (!fileUrl || !fileUrl.startsWith("http")) {
      return NextResponse.json({ error: "Invalid media URL." }, { status: 400 });
    }

    const upstream = await fetch(fileUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        Referer: "https://www.instagram.com/",
      },
    });

    if (!upstream.ok || !upstream.body) {
      return NextResponse.json(
        { error: `Upstream download failed (${upstream.status}).` },
        { status: upstream.status || 502 }
      );
    }

    const contentType = upstream.headers.get("content-type") || "application/octet-stream";
    const ext = contentType.includes("video")
      ? "mp4"
      : contentType.includes("png")
      ? "png"
      : contentType.includes("webp")
      ? "webp"
      : "jpg";

    const safeName = filenameParam.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 40) || "media";

    return new NextResponse(upstream.body, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${safeName}.${ext}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("Download proxy error:", err);
    return NextResponse.json({ error: "Failed to stream file." }, { status: 500 });
  }
}