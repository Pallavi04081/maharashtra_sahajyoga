/**
 * YouTube Data API v3 – fetch upcoming live events for a channel (by handle).
 * Requires VITE_YOUTUBE_API_KEY to be set. See .env.example.
 */

const YOUTUBE_API_BASE = "https://www.googleapis.com/youtube/v3";

export type UpcomingLiveEvent = {
  id: string;
  title: string;
  thumbnail: string;
  scheduledStartTime: string; // ISO 8601
  url: string;
};

export type LatestVideo = {
  id: string;
  title: string;
  thumbnail: string;
  publishedAt: string; // ISO 8601
  url: string;
};

export function getChannelUrl(handle: string): string {
  const clean = handle.replace(/^@/, "");
  return `https://www.youtube.com/@${clean}/streams`;
}

function getApiKey(): string | undefined {
  return import.meta.env.VITE_YOUTUBE_API_KEY as string | undefined;
}

async function getChannelId(apiKey: string, handle: string): Promise<string | null> {
  const clean = handle.replace(/^@/, "");
  const url = `${YOUTUBE_API_BASE}/channels?part=id&forHandle=${encodeURIComponent(clean)}&key=${apiKey}`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const data = await res.json();
  const id = data?.items?.[0]?.id;
  return id ?? null;
}

const MAX_UPCOMING = 10;
const MAX_LATEST = 10;

async function searchUpcomingVideoIds(
  apiKey: string,
  channelId: string,
  maxResults: number = MAX_UPCOMING
): Promise<string[]> {
  const url = `${YOUTUBE_API_BASE}/search?part=snippet&channelId=${channelId}&eventType=upcoming&type=video&maxResults=${maxResults}&key=${apiKey}`;
  const res = await fetch(url);
  if (!res.ok) return [];
  const data = await res.json();
  const items = data?.items ?? [];
  return items
    .map((item: { id?: { videoId?: string } }) => item?.id?.videoId)
    .filter(Boolean)
    .slice(0, maxResults);
}

async function getVideosDetails(
  apiKey: string,
  videoIds: string[]
): Promise<UpcomingLiveEvent[]> {
  if (videoIds.length === 0) return [];
  const idParam = videoIds.join(",");
  const url = `${YOUTUBE_API_BASE}/videos?part=snippet,liveStreamingDetails&id=${idParam}&key=${apiKey}`;
  const res = await fetch(url);
  if (!res.ok) return [];
  const data = await res.json();
  const items = data?.items ?? [];
  return items
    .filter(
      (v: { liveStreamingDetails?: { scheduledStartTime?: string } }) =>
        v?.liveStreamingDetails?.scheduledStartTime
    )
    .map((v: {
      id: string;
      snippet?: { title?: string; thumbnails?: { medium?: { url?: string }; high?: { url?: string } } };
      liveStreamingDetails?: { scheduledStartTime?: string };
    }) => ({
      id: v.id,
      title: v.snippet?.title ?? "Upcoming live",
      thumbnail:
        v.snippet?.thumbnails?.high?.url ??
        v.snippet?.thumbnails?.medium?.url ??
        "",
      scheduledStartTime: v.liveStreamingDetails?.scheduledStartTime ?? "",
      url: `https://www.youtube.com/watch?v=${v.id}`,
    }))
    .sort(
      (a: UpcomingLiveEvent, b: UpcomingLiveEvent) =>
        new Date(a.scheduledStartTime).getTime() -
        new Date(b.scheduledStartTime).getTime()
    );
}

export type FetchResult =
  | { status: "ok"; events: UpcomingLiveEvent[] }
  | { status: "no_key" }
  | { status: "error"; message?: string };

export type FetchLatestResult =
  | { status: "ok"; videos: LatestVideo[] }
  | { status: "no_key" }
  | { status: "error"; message?: string };

async function searchLatestVideoIds(
  apiKey: string,
  channelId: string,
  maxResults: number
): Promise<string[]> {
  const url = `${YOUTUBE_API_BASE}/search?part=snippet&channelId=${channelId}&order=date&type=video&maxResults=${maxResults}&key=${apiKey}`;
  const res = await fetch(url);
  if (!res.ok) return [];
  const data = await res.json();
  const items = data?.items ?? [];
  return items
    .map((item: { id?: { videoId?: string } }) => item?.id?.videoId)
    .filter(Boolean)
    .slice(0, maxResults);
}

async function getLatestVideosDetails(
  apiKey: string,
  videoIds: string[]
): Promise<LatestVideo[]> {
  if (videoIds.length === 0) return [];
  const idParam = videoIds.join(",");
  const url = `${YOUTUBE_API_BASE}/videos?part=snippet,liveStreamingDetails&id=${idParam}&key=${apiKey}`;
  const res = await fetch(url);
  if (!res.ok) return [];
  const data = await res.json();
  const items = data?.items ?? [];
  const now = Date.now();
  return items
    .filter(
      (v: {
        snippet?: { liveBroadcastContent?: string; publishedAt?: string };
        liveStreamingDetails?: { actualEndTime?: string };
      }) => {
        // Exclude anything still live or scheduled for the future (premieres, upcoming/live streams).
        const broadcastState = v.snippet?.liveBroadcastContent;
        if (broadcastState && broadcastState !== "none") return false;
        // A past live stream must have actually ended.
        if (v.liveStreamingDetails && !v.liveStreamingDetails.actualEndTime) return false;
        // Safety net against any video whose publish time is still in the future.
        const publishedAt = v.snippet?.publishedAt;
        if (publishedAt && new Date(publishedAt).getTime() > now) return false;
        return true;
      }
    )
    .map(
      (v: {
        id: string;
        snippet?: {
          title?: string;
          publishedAt?: string;
          thumbnails?: { medium?: { url?: string }; high?: { url?: string } };
        };
      }) => ({
        id: v.id,
        title: v.snippet?.title ?? "Video",
        thumbnail:
          v.snippet?.thumbnails?.high?.url ??
          v.snippet?.thumbnails?.medium?.url ??
          "",
        publishedAt: v.snippet?.publishedAt ?? "",
        url: `https://www.youtube.com/watch?v=${v.id}`,
      })
    );
}

/**
 * Fetches the latest (most recent) videos for a YouTube channel by handle.
 * @param channelHandle - e.g. "nsysmaharashtra" or "MaharashtraSahajayoga"
 * @param maxResults - default 10
 */
export async function fetchLatestVideosForChannel(
  channelHandle: string,
  maxResults: number = 10
): Promise<FetchLatestResult> {
  const apiKey = getApiKey();
  if (!apiKey?.trim()) return { status: "no_key" };

  try {
    const channelId = await getChannelId(apiKey, channelHandle);
    if (!channelId) {
      return { status: "error", message: "Channel not found or API key invalid." };
    }

    // Fetch a larger buffer than requested since upcoming/live/premiere videos
    // get filtered out afterwards — without this, a channel with several
    // scheduled-but-not-yet-aired uploads could return fewer than maxResults.
    const searchBuffer = Math.min(maxResults * 3, 50);
    const videoIds = await searchLatestVideoIds(apiKey, channelId, searchBuffer);
    const videos =
      videoIds.length > 0
        ? (await getLatestVideosDetails(apiKey, videoIds)).slice(0, maxResults)
        : [];
    return { status: "ok", videos };
  } catch (e) {
    const message =
      e instanceof Error ? e.message : "Failed to load latest videos.";
    return { status: "error", message };
  }
}

/**
 * Fetches upcoming live events for a YouTube channel by handle (max 10).
 * @param channelHandle - e.g. "nsysmaharashtra" or "MaharashtraSahajayoga"
 */
export async function fetchUpcomingLiveEventsForChannel(
  channelHandle: string
): Promise<FetchResult> {
  const apiKey = getApiKey();
  if (!apiKey?.trim()) return { status: "no_key" };

  try {
    const channelId = await getChannelId(apiKey, channelHandle);
    if (!channelId) {
      return { status: "error", message: "Channel not found or API key invalid." };
    }

    const videoIds = await searchUpcomingVideoIds(apiKey, channelId, MAX_UPCOMING);
    const events =
      videoIds.length > 0
        ? (await getVideosDetails(apiKey, videoIds)).slice(0, MAX_UPCOMING)
        : [];
    return { status: "ok", events };
  } catch (e) {
    const message =
      e instanceof Error ? e.message : "Failed to load upcoming events.";
    return { status: "error", message };
  }
}

/** NSYS Maharashtra channel – for backward compatibility */
export const NSYS_CHANNEL_HANDLE = "nsysmaharashtra";
export const NSYS_CHANNEL_URL = getChannelUrl(NSYS_CHANNEL_HANDLE);

export async function fetchUpcomingLiveEvents(): Promise<FetchResult> {
  return fetchUpcomingLiveEventsForChannel(NSYS_CHANNEL_HANDLE);
}

/** Maharashtra Sahajyoga channel */
export const MAHARASHTRA_SAHAJAYOGA_CHANNEL_HANDLE = "MaharashtraSahajayoga";
export const MAHARASHTRA_SAHAJAYOGA_CHANNEL_URL = getChannelUrl(MAHARASHTRA_SAHAJAYOGA_CHANNEL_HANDLE);
