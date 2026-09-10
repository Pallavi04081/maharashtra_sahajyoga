import { useEffect, useState } from "react";
import { ExternalLink, Loader2, Play, Youtube } from "lucide-react";
import { format } from "date-fns";
import { enIN } from "date-fns/locale";
import {
  fetchLatestVideosForChannel,
  fetchUpcomingLiveEventsForChannel,
  NSYS_CHANNEL_HANDLE,
  NSYS_CHANNEL_URL,
  MAHARASHTRA_SAHAJAYOGA_CHANNEL_HANDLE,
  MAHARASHTRA_SAHAJAYOGA_CHANNEL_URL,
} from "@/lib/youtube";

type FeaturedVideo = {
  id: string;
  title: string;
  thumbnail: string;
  url: string;
  when: string; // ISO date, either scheduled or published
  isLive: boolean;
};

type ChannelFeature = {
  handle: string;
  channelUrl: string;
  channelLabel: string;
  video: FeaturedVideo | null;
  loading: boolean;
};

const CHANNELS = [
  {
    handle: NSYS_CHANNEL_HANDLE,
    channelUrl: NSYS_CHANNEL_URL,
    channelLabel: "NSYS Maharashtra",
  },
  {
    handle: MAHARASHTRA_SAHAJAYOGA_CHANNEL_HANDLE,
    channelUrl: MAHARASHTRA_SAHAJAYOGA_CHANNEL_URL,
    channelLabel: "Maharashtra Sahajyoga",
  },
];

async function loadFeaturedVideo(handle: string): Promise<FeaturedVideo | null> {
  const upcoming = await fetchUpcomingLiveEventsForChannel(handle);
  if (upcoming.status === "ok" && upcoming.events.length > 0) {
    const e = upcoming.events[0];
    return { id: e.id, title: e.title, thumbnail: e.thumbnail, url: e.url, when: e.scheduledStartTime, isLive: true };
  }

  const latest = await fetchLatestVideosForChannel(handle, 1);
  if (latest.status === "ok" && latest.videos.length > 0) {
    const v = latest.videos[0];
    return { id: v.id, title: v.title, thumbnail: v.thumbnail, url: v.url, when: v.publishedAt, isLive: false };
  }

  return null;
}

const FeaturedVideoCard = ({ feature }: { feature: ChannelFeature }) => {
  const formatted = feature.video?.when
    ? format(new Date(feature.video.when), "EEE, d MMM yyyy", { locale: enIN })
    : null;

  return (
    <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden card-hover">
      <div className="flex items-center justify-between gap-2 px-4 pt-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600">
          <Youtube className="h-3.5 w-3.5" />
          {feature.channelLabel}
        </span>
        <a
          href={feature.channelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] font-medium text-primary hover:underline inline-flex items-center gap-1"
        >
          Channel
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      {feature.loading ? (
        <div className="flex items-center justify-center py-14">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      ) : feature.video ? (
        <a
          href={feature.video.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group block"
        >
          <div className="relative aspect-video w-full overflow-hidden bg-muted mt-3">
            {feature.video.thumbnail ? (
              <img
                src={feature.video.thumbnail}
                alt={feature.video.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                <Play className="h-10 w-10" />
              </div>
            )}
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity group-hover:opacity-100">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/90 text-primary-foreground shadow-lg">
                <Play className="h-6 w-6 ml-0.5" />
              </span>
            </div>
            {feature.video.isLive && (
              <div className="absolute top-2 left-2 rounded bg-red-600 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                Upcoming Live
              </div>
            )}
          </div>
          <div className="p-4">
            <h3 className="font-devanagari line-clamp-2 text-sm font-semibold text-foreground leading-snug">
              {feature.video.title}
            </h3>
            {formatted && (
              <p className="mt-2 text-xs text-muted-foreground">{formatted}</p>
            )}
          </div>
        </a>
      ) : (
        <div className="p-6 text-center">
          <p className="text-sm text-muted-foreground mb-4">
            Subscribe to catch our latest sessions and live streams.
          </p>
          <a
            href={feature.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#FF0000] px-4 py-2 text-xs font-semibold text-white shadow-md hover:bg-[#CC0000] transition-all"
          >
            <Youtube className="h-4 w-4" />
            Open channel
          </a>
        </div>
      )}
    </div>
  );
};

const ExamWorkshopBanner = () => {
  const [features, setFeatures] = useState<ChannelFeature[]>(
    CHANNELS.map((c) => ({ ...c, video: null, loading: true }))
  );

  useEffect(() => {
    let cancelled = false;

    CHANNELS.forEach((channel, index) => {
      loadFeaturedVideo(channel.handle).then((video) => {
        if (cancelled) return;
        setFeatures((prev) => {
          const next = [...prev];
          next[index] = { ...channel, video, loading: false };
          return next;
        });
      });
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="py-16 bg-section-warm">
      <div className="max-w-4xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-8">
          <div className="section-divider mx-auto mb-4" />
          <h2 className="text-xl md:text-2xl font-bold font-devanagari text-foreground mb-2">
            नवीनतम कार्यशाळा व सत्रे
          </h2>
          <p className="text-muted-foreground text-sm">
            Latest sessions from our YouTube channels
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {features.map((feature) => (
            <FeaturedVideoCard key={feature.handle} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExamWorkshopBanner;
