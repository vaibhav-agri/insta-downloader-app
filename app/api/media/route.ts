import { NextRequest, NextResponse } from "next/server";

function stripUserObjects(obj: any): any {
  if (!obj || typeof obj !== "object") return obj;
  if (Array.isArray(obj)) {
    return obj.map((item) => stripUserObjects(item));
  }

  const blockedKeys = new Set([
    "user",
    "owner",
    "author",
    "creator",
    "profile_pic_url",
    "profile_pic_url_hd",
    "hd_profile_pic_url_info",
    "avatar",
    "userinfo",
    "user_info",
  ]);

  const clone: Record<string, any> = {};
  for (const [key, val] of Object.entries(obj)) {
    if (blockedKeys.has(key.toLowerCase())) continue;
    clone[key] = stripUserObjects(val);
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

  // Search only inside media-safe subtree (without user/profile pic fields)
  const safeTree = stripUserObjects(node);

  const searchSafe = (cur: any, depth = 0): string => {
    if (!cur || typeof cur !== "object" || depth > 6) return "";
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

  const safeTree = stripUserObjects(node);

  const searchVideo = (cur: any, depth = 0): string => {
    if (!cur || typeof cur !== "object" || depth > 6) return "";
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

function extractMediaFromNode(node: any, idx: number) {
  const target = node?.media || node?.item || node?.node || node;

  const videoUrl = findMediaVideo(target);
  const thumbUrl = findMediaImage(target);

  const caption =
    typeof target?.caption === "string"
      ? target.caption
      : target?.caption?.text ||
        target?.edge_media_to_caption?.edges?.[0]?.node?.text ||
        target?.title ||
        `Post / Reel #${idx + 1}`;

  const ownerHandle = String(
    target?.user?.username ||
      target?.owner?.username ||
      target?.author?.username ||
      ""
  )
    .replace(/^@/, "")
    .toLowerCase()
    .trim();

  return {
    id: String(target?.id || target?.pk || target?.code || idx),
    // Never fall back to DP/avatar for post/reel thumbnails
    thumbnail: thumbUrl,
    downloadUrl: videoUrl || thumbUrl,
    caption,
    isVideo: Boolean(videoUrl),
    ownerHandle,
  };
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

      const data = await res.json();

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

      const item =
        data?.data?.item ||
        data?.data?.media ||
        data?.data ||
        data?.item ||
        data;

      const parsed = extractMediaFromNode(item, 0);

      const authorName =
        item?.user?.full_name ||
        item?.owner?.full_name ||
        item?.user?.username ||
        item?.owner?.username ||
        "Instagram Creator";

      const handle = item?.user?.username
        ? `@${item.user.username}`
        : item?.owner?.username
        ? `@${item.owner.username}`
        : "@instagram";

      return NextResponse.json({
        kind: "post",
        title: parsed.caption,
        author: authorName,
        handle,
        thumbnail: parsed.thumbnail,
        downloadUrl: parsed.downloadUrl,
        isVideo: parsed.isVideo,
        remainingQuota: remaining,
      });
    }

    // 2. USERNAME MODE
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

    const profileJson = await profileRes.json();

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

    let mediaList: Array<{
      id: string;
      thumbnail: string;
      downloadUrl: string;
      caption: string;
      isVideo: boolean;
    }> = [];

    if (userId) {
      const reelsEndpoint = `https://${apiHost}/user/reels_videos/?user_id=${encodeURIComponent(
        String(userId)
      )}`;

      const reelsRes = await fetch(reelsEndpoint, { method: "GET", headers });
      const reelsJson = await reelsRes.json();

      if (reelsRes.ok) {
        const rawItems =
          reelsJson?.data?.items ||
          reelsJson?.data?.reels ||
          reelsJson?.data?.medias ||
          reelsJson?.items ||
          reelsJson?.reels ||
          [];

        if (Array.isArray(rawItems)) {
          const allParsed = rawItems.map((entry: any, idx: number) =>
            extractMediaFromNode(entry, idx)
          );

          const ownItems = allParsed.filter(
            (m) => !m.ownerHandle || m.ownerHandle === targetLower
          );
          const finalSource = ownItems.length > 0 ? ownItems : allParsed;

          mediaList = finalSource.slice(0, 12).map(({ ownerHandle, ...rest }) => rest);
        }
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