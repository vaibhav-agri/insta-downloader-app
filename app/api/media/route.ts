import { NextRequest, NextResponse } from "next/server";

function stripAvatarFields(obj: any): any {
  if (!obj || typeof obj !== "object") return obj;
  if (Array.isArray(obj)) {
    return obj.map((item) => stripAvatarFields(item));
  }

  const blockedAvatarKeys = new Set([
    "profile_pic_url",
    "profile_pic_url_hd",
    "hd_profile_pic_url_info",
    "avatar",
    "avatar_url",
    "profile_pic",
  ]);

  const clone: Record<string, any> = {};
  for (const [key, val] of Object.entries(obj)) {
    if (blockedAvatarKeys.has(key.toLowerCase())) continue;
    clone[key] = stripAvatarFields(val);
  }
  return clone;
}

function findMediaImage(node: any): string {
  if (!node || typeof node !== "object") return "";

  const direct =
    node?.thumbnail_url ||
    node?.display_url ||
    node?.cover_url ||
    node?.image_url ||
    node?.image_versions2?.candidates?.[0]?.url ||
    node?.carousel_media?.[0]?.display_url ||
    node?.carousel_media?.[0]?.thumbnail_url ||
    node?.carousel_media?.[0]?.image_versions2?.candidates?.[0]?.url ||
    "";

  if (typeof direct === "string" && direct.startsWith("http")) {
    return direct;
  }

  const safeTree = stripAvatarFields(node);

  const searchSafe = (cur: any, depth = 0): string => {
    if (!cur || typeof cur !== "object" || depth > 7) return "";
    if (Array.isArray(cur)) {
      for (const el of cur) {
        const found = searchSafe(el, depth + 1);
        if (found) return found;
      }
      return "";
    }

    for (const [k, v] of Object.entries(cur)) {
      const kl = k.toLowerCase();
      if (
        typeof v === "string" &&
        v.startsWith("http") &&
        !kl.includes("video") &&
        !kl.includes("profile") &&
        !kl.includes("avatar") &&
        (kl.includes("thumb") ||
          kl.includes("cover") ||
          kl.includes("display") ||
          kl.includes("image") ||
          kl.includes("preview") ||
          kl.includes("url"))
      ) {
        if (!v.toLowerCase().includes(".mp4")) {
          return v;
        }
      }
    }

    for (const v of Object.values(cur)) {
      if (v && typeof v === "object") {
        const found = searchSafe(v, depth + 1);
        if (found) return found;
      }
    }

    return "";
  };

  return searchSafe(safeTree);
}

function findMediaVideo(node: any): string {
  if (!node || typeof node !== "object") return "";

  const direct =
    node?.video_url ||
    node?.video_versions?.[0]?.url ||
    node?.play_url ||
    node?.media_url ||
    node?.carousel_media?.[0]?.video_url ||
    node?.carousel_media?.[0]?.video_versions?.[0]?.url ||
    "";

  if (typeof direct === "string" && direct.startsWith("http")) {
    return direct;
  }

  const safeTree = stripAvatarFields(node);

  const searchVideo = (cur: any, depth = 0): string => {
    if (!cur || typeof cur !== "object" || depth > 7) return "";
    if (Array.isArray(cur)) {
      for (const el of cur) {
        const found = searchVideo(el, depth + 1);
        if (found) return found;
      }
      return "";
    }

    for (const [k, v] of Object.entries(cur)) {
      const kl = k.toLowerCase();
      if (
        typeof v === "string" &&
        v.startsWith("http") &&
        (kl.includes("video") || kl.includes("play") || v.toLowerCase().includes(".mp4"))
      ) {
        return v;
      }
    }

    for (const v of Object.values(cur)) {
      if (v && typeof v === "object") {
        const found = searchVideo(v, depth + 1);
        if (found) return found;
      }
    }

    return "";
  };

  return searchVideo(safeTree);
}

function deepFindCaptionText(obj: any, depth = 0): string {
  if (!obj || typeof obj !== "object" || depth > 6) return "";

  if (typeof obj.text === "string" && obj.text.trim().length > 0) {
    return obj.text.trim();
  }

  if (obj.caption) {
    if (typeof obj.caption === "string" && obj.caption.trim().length > 0) {
      return obj.caption.trim();
    }
    if (typeof obj.caption?.text === "string" && obj.caption.text.trim().length > 0) {
      return obj.caption.text.trim();
    }
    if (typeof obj.caption === "object") {
      for (const [k, v] of Object.entries(obj.caption)) {
        if (
          typeof v === "string" &&
          v.trim().length > 1 &&
          !v.startsWith("http") &&
          !k.toLowerCase().includes("id") &&
          !k.toLowerCase().includes("status") &&
          !k.toLowerCase().includes("type")
        ) {
          return v.trim();
        }
      }
    }
  }

  const edgeText = obj?.edge_media_to_caption?.edges?.[0]?.node?.text;
  if (typeof edgeText === "string" && edgeText.trim().length > 0) {
    return edgeText.trim();
  }

  for (const [k, v] of Object.entries(obj)) {
    const kl = k.toLowerCase();
    if (
      typeof v === "string" &&
      (kl.includes("caption") || kl.includes("desc") || kl.includes("title")) &&
      v.trim().length > 0 &&
      !v.startsWith("http")
    ) {
      return v.trim();
    }
    if (v && typeof v === "object" && !kl.includes("user") && !kl.includes("owner")) {
      const nested = deepFindCaptionText(v, depth + 1);
      if (nested) return nested;
    }
  }

  return "";
}

function deepFindCreatorInfo(
  obj: any,
  depth = 0
): { username: string; fullName: string } {
  if (!obj || typeof obj !== "object" || depth > 7) {
    return { username: "", fullName: "" };
  }

  let username = "";
  let fullName = "";

  if (typeof obj.username === "string" && obj.username.trim()) {
    username = obj.username.replace(/^@/, "").trim();
  }

  if (typeof obj.full_name === "string" && obj.full_name.trim()) {
    fullName = obj.full_name.trim();
  } else if (typeof obj.author_name === "string" && obj.author_name.trim()) {
    fullName = obj.author_name.trim();
  }

  if (username && fullName) {
    return { username, fullName };
  }

  for (const val of Object.values(obj)) {
    if (val && typeof val === "object") {
      const child = deepFindCreatorInfo(val, depth + 1);
      if (!username && child.username) username = child.username;
      if (!fullName && child.fullName) fullName = child.fullName;
      if (username && fullName) break;
    }
  }

  return { username, fullName };
}

function extractHashtags(text: string): string[] {
  if (!text) return [];
  const matches = text.match(/#[\w\u0900-\u097F]+/g) || [];
  const unique: string[] = [];
  for (const tag of matches) {
    const clean = tag.trim();
    if (
      clean &&
      clean.length <= 40 &&
      !/^#\d+$/.test(clean) &&
      !unique.some((t) => t.toLowerCase() === clean.toLowerCase())
    ) {
      unique.push(clean);
    }
  }
  return unique;
}

function buildTitleAndCaption(rawCaption: string, fallbackTitle: string) {
  const cleaned = (rawCaption || "").replace(/\r\n/g, "\n").trim();
  const hashtags = extractHashtags(cleaned);

  if (!cleaned) {
    return {
      title: fallbackTitle,
      caption: "",
      hashtags: [],
    };
  }

  const lines = cleaned
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  const firstContentLine =
    lines.find((line) => line.replace(/#[\w\u0900-\u097F]+/g, "").trim().length > 0) ||
    lines[0] ||
    fallbackTitle;

  const titleWithoutTags = firstContentLine.replace(/#[\w\u0900-\u097F]+/g, "").trim();
  const baseTitle = titleWithoutTags || firstContentLine;
  const title = baseTitle.slice(0, 90) + (baseTitle.length > 90 ? "..." : "");

  return {
    title,
    caption: cleaned,
    hashtags,
  };
}

function unwrapMediaNode(entry: any) {
  return entry?.data || entry?.media || entry?.item || entry?.node || entry;
}

function extractTimestamp(target: any, entry: any): number {
  const candidates = [
    target?.taken_at,
    target?.taken_at_timestamp,
    target?.device_timestamp,
    entry?.taken_at,
    entry?.taken_at_timestamp,
    target?.caption?.created_at,
    target?.caption?.created_at_utc,
  ];
  for (const val of candidates) {
    const num = Number(val);
    if (!Number.isNaN(num) && num > 0) {
      return num > 1e12 ? Math.floor(num / 1000) : num;
    }
  }
  return 0;
}

function findOwnerHandle(entry: any, target: any): string {
  const candidates = [
    target?.user?.username,
    target?.caption?.user?.username,
    target?.owner?.username,
    target?.author?.username,
    target?.username,
    entry?.user?.username,
    entry?.owner?.username,
    entry?.author?.username,
  ];

  for (const c of candidates) {
    if (typeof c === "string" && c.trim()) {
      return c.replace(/^@/, "").toLowerCase().trim();
    }
  }
  return "";
}

function extractMediaFromNode(entry: any, idx: number, fallbackUserHandle = "") {
  const target = unwrapMediaNode(entry);

  const videoUrl = findMediaVideo(target);
  const thumbUrl = findMediaImage(target);

  const rawCaption =
    (typeof target?.caption === "string" ? target.caption : "") ||
    target?.caption?.text ||
    target?.edge_media_to_caption?.edges?.[0]?.node?.text ||
    (typeof entry?.caption === "string" ? entry.caption : "") ||
    entry?.caption?.text ||
    deepFindCaptionText(target) ||
    deepFindCaptionText(entry) ||
    "";

  const { title, caption, hashtags } = buildTitleAndCaption(
    String(rawCaption || ""),
    `Instagram ${videoUrl ? "Reel" : "Post"} #${idx + 1}`
  );

  const detectedHandle = findOwnerHandle(entry, target);
  const ownerHandle =
    detectedHandle || fallbackUserHandle.replace(/^@/, "").toLowerCase().trim();

  return {
    id: String(target?.id || target?.pk || target?.code || entry?.id || idx),
    thumbnail: thumbUrl,
    downloadUrl: videoUrl || thumbUrl,
    title,
    caption,
    hashtags,
    isVideo: Boolean(videoUrl),
    takenAt: extractTimestamp(target, entry),
    ownerHandle,
  };
}

function extractItemsArray(json: any): any[] {
  if (!json || typeof json !== "object") return [];
  const candidates = [
    json?.items,
    json?.data?.items,
    json?.data?.reels,
    json?.data?.medias,
    json?.data?.posts,
    json?.data?.feed,
    json?.data?.user?.edge_owner_to_timeline_media?.edges,
    json?.reels,
    json?.medias,
    json?.posts,
    json?.feed,
  ];
  for (const c of candidates) {
    if (Array.isArray(c) && c.length > 0) return c;
  }
  return [];
}

async function safeJson(res: Response): Promise<any> {
  try {
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  } catch {
    return null;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const mode: "link" | "username" = body?.mode;
    const rawQuery: string = (body?.query || "").trim();

    if (!rawQuery) {
      return NextResponse.json(
        { error: "Please provide a valid Instagram URL or username." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RAPIDAPI_KEY;
    const apiHost = process.env.RAPIDAPI_HOST;

    if (!apiKey || !apiHost) {
      return NextResponse.json(
        { error: "RAPIDAPI_KEY or RAPIDAPI_HOST is missing in .env.local." },
        { status: 500 }
      );
    }

    const headers = {
      "x-rapidapi-key": apiKey,
      "x-rapidapi-host": apiHost,
    };

    // 1. LINK MODE
    if (mode === "link") {
      if (!rawQuery.toLowerCase().includes("instagram.com")) {
        return NextResponse.json(
          { error: "Please enter a valid instagram.com Reel or Post URL." },
          { status: 400 }
        );
      }

      const endpoint = `https://${apiHost}/media_info_from_url/v1/?url=${encodeURIComponent(
        rawQuery
      )}&raw=true`;

      const res = await fetch(endpoint, { method: "GET", headers });
      const remaining = res.headers.get("x-ratelimit-requests-remaining");
      if (remaining !== null) {
        console.log("[RAPIDAPI QUOTA REMAINING]:", remaining);
      }

      const data = await safeJson(res);

      if (!res.ok) {
        return NextResponse.json(
          {
            error:
              data?.message ||
              data?.detail ||
              `RapidAPI error (${res.status}) while fetching Reel/Post.`,
          },
          { status: res.status }
        );
      }

      const rawItem =
        data?.data?.item ||
        data?.data?.media ||
        data?.data ||
        data?.item ||
        data;

      const parsed = extractMediaFromNode(rawItem, 0);
      const unwrapped = unwrapMediaNode(rawItem);

      const directAuthorName =
        unwrapped?.user?.full_name ||
        unwrapped?.caption?.user?.full_name ||
        unwrapped?.owner?.full_name ||
        rawItem?.user?.full_name ||
        "";

      const directRawUsername =
        unwrapped?.user?.username ||
        unwrapped?.caption?.user?.username ||
        unwrapped?.owner?.username ||
        rawItem?.user?.username ||
        "";

      const creatorInfo = deepFindCreatorInfo(data);
      const resolvedUsername = (directRawUsername || creatorInfo.username || "")
        .replace(/^@/, "")
        .trim();

      const resolvedAuthor =
        directAuthorName ||
        creatorInfo.fullName ||
        resolvedUsername ||
        "Instagram Creator";

      const resolvedHandle = resolvedUsername
        ? `@${resolvedUsername}`
        : "@instagram";

      return NextResponse.json({
        kind: "post",
        title: parsed.title,
        caption: parsed.caption,
        hashtags: parsed.hashtags,
        author: resolvedAuthor,
        handle: resolvedHandle,
        thumbnail: parsed.thumbnail,
        downloadUrl: parsed.downloadUrl,
        isVideo: parsed.isVideo,
        remainingQuota: remaining,
      });
    }

    // 2. USERNAME MODE (REELS + FEED POSTS LATEST FIRST)
    const cleanUsername = rawQuery.replace(/^@/, "").trim();
    const targetLower = cleanUsername.toLowerCase();

    const profileEndpoint = `https://${apiHost}/user/info_v2/?username=${encodeURIComponent(
      cleanUsername
    )}`;

    const profileRes = await fetch(profileEndpoint, { method: "GET", headers });
    const remaining = profileRes.headers.get("x-ratelimit-requests-remaining");
    if (remaining !== null) {
      console.log("[RAPIDAPI QUOTA REMAINING]:", remaining);
    }

    const profileJson = await safeJson(profileRes);

    if (!profileRes.ok) {
      return NextResponse.json(
        {
          error:
            profileJson?.message ||
            profileJson?.detail ||
            `RapidAPI error (${profileRes.status}) while fetching profile.`,
        },
        { status: profileRes.status }
      );
    }

    const userObj =
      profileJson?.data?.user ||
      profileJson?.data ||
      profileJson?.user ||
      profileJson;

    const userId = userObj?.id || userObj?.pk || userObj?.user_id;
    const actualHandle = String(userObj?.username || cleanUsername)
      .replace(/^@/, "")
      .toLowerCase()
      .trim();

    let mediaList: Array<{
      id: string;
      thumbnail: string;
      downloadUrl: string;
      title: string;
      caption: string;
      hashtags: string[];
      isVideo: boolean;
    }> = [];

    if (userId) {
      const encodedId = encodeURIComponent(String(userId));
      const encodedUsername = encodeURIComponent(actualHandle || cleanUsername);

      const reelsUrl = `https://${apiHost}/user/reels_videos/?user_id=${encodedId}`;
      const feedUrl = `https://${apiHost}/user/feed_username/?username=${encodedUsername}`;

      const [reelsSettled, feedSettled] = await Promise.allSettled([
        fetch(reelsUrl, { method: "GET", headers }).then(async (r) =>
          r.ok ? await safeJson(r) : null
        ),
        fetch(feedUrl, { method: "GET", headers }).then(async (r) =>
          r.ok ? await safeJson(r) : null
        ),
      ]);

      const reelsJson =
        reelsSettled.status === "fulfilled" ? reelsSettled.value : null;
      const feedJson =
        feedSettled.status === "fulfilled" ? feedSettled.value : null;

      const combinedRaw = [
        ...extractItemsArray(reelsJson),
        ...extractItemsArray(feedJson),
      ];

      if (combinedRaw.length > 0) {
        const allParsed = combinedRaw.map((entry: any, idx: number) =>
          extractMediaFromNode(entry, idx, actualHandle)
        );

        const strictlyOwnItems = allParsed.filter(
          (m) => m.ownerHandle === targetLower || m.ownerHandle === actualHandle
        );

        const sourceToUse =
          strictlyOwnItems.length > 0 ? strictlyOwnItems : allParsed;

        const seen = new Set<string>();
        const deduped = sourceToUse.filter((item) => {
          const key = item.id || item.downloadUrl;
          if (!key) return true;
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        });

        deduped.sort((a, b) => (b.takenAt || 0) - (a.takenAt || 0));

        mediaList = deduped
          .slice(0, 30)
          .map(({ ownerHandle, takenAt, ...rest }) => rest);
      }
    }

    return NextResponse.json({
      kind: "profile",
      profile: {
        name: userObj?.full_name || cleanUsername,
        username: `@${userObj?.username || cleanUsername}`,
        bio: userObj?.biography || "",
        avatar:
          userObj?.profile_pic_url_hd ||
          userObj?.profile_pic_url ||
          userObj?.hd_profile_pic_url_info?.url ||
          "",
        followers: userObj?.follower_count ?? null,
        following: userObj?.following_count ?? null,
        postsCount: userObj?.media_count ?? mediaList.length,
      },
      media: mediaList,
      remainingQuota: remaining,
    });
  } catch (err) {
    console.error("API /media error:", err);
    return NextResponse.json(
      { error: "Server error while fetching data from RapidAPI." },
      { status: 500 }
    );
  }
}