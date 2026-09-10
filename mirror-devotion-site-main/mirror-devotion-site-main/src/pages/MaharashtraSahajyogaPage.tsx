import Layout from "@/components/Layout";
import {
  fetchUpcomingLiveEventsForChannel,
  fetchLatestVideosForChannel,
  MAHARASHTRA_SAHAJAYOGA_CHANNEL_HANDLE,
  MAHARASHTRA_SAHAJAYOGA_CHANNEL_URL,
  type UpcomingLiveEvent,
  type LatestVideo,
} from "@/lib/youtube";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import OfflineEventsGrid, { type OfflineEvent } from "@/components/OfflineEventsGrid";
import { format } from "date-fns";
import { enIN } from "date-fns/locale";
import {
  AlertCircle,
  Calendar,
  Clock,
  ExternalLink,
  Loader2,
  MonitorPlay,
  Play,
  Radio,
  Users,
  Youtube,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";

const maharashtraSahajyogaOfflineEvents: OfflineEvent[] = [
  {
    title: "विभागीय श्री पूजा कार्यक्रम (नमुना)",
    location: "कोल्हापूर, महाराष्ट्र",
    date: "Sample date — update with real event",
    image: "/images/jalgaon.jpeg",
  },
  {
    title: "साप्ताहिक ध्यान सत्संग (नमुना)",
    location: "नाशिक, महाराष्ट्र",
    date: "Sample date — update with real event",
    image: "/images/Bramhpuri.jpeg",
  },
];

function VideoPlayerDialog({
  videoId,
  onOpenChange,
}: {
  videoId: string | null;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={!!videoId} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl w-[95vw] p-0 overflow-hidden bg-black border-none">
        <DialogTitle className="sr-only">Video player</DialogTitle>
        {videoId && (
          <div className="aspect-video w-full">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function UpcomingLiveCard({
  event,
  onPlay,
}: {
  event: UpcomingLiveEvent;
  onPlay: (id: string) => void;
}) {
  const date = new Date(event.scheduledStartTime);
  const formatted = format(date, "EEE, d MMM yyyy · h:mm a", { locale: enIN });

  return (
    <button
      type="button"
      onClick={() => onPlay(event.id)}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-200 hover:border-primary/40 hover:shadow-lg hover:-translate-y-0.5 text-left"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-muted">
        {event.thumbnail ? (
          <img
            src={event.thumbnail}
            alt=""
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <Radio className="h-12 w-12" />
          </div>
        )}
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity group-hover:opacity-100">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/90 text-primary-foreground shadow-lg">
            <Play className="h-6 w-6 ml-0.5" />
          </span>
        </div>
        <div className="absolute bottom-2 left-2 rounded bg-red-600 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
          Live
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-devanagari line-clamp-2 text-sm font-semibold text-foreground leading-snug">
          {event.title}
        </h3>
        <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
          <Calendar className="h-3.5 w-3.5 shrink-0 text-primary" />
          <span>{formatted}</span>
        </div>
        <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
          <Play className="h-3 w-3" />
          Play here
        </span>
      </div>
    </button>
  );
}

function LatestVideoCard({
  video,
  onPlay,
}: {
  video: LatestVideo;
  onPlay: (id: string) => void;
}) {
  const date = new Date(video.publishedAt);
  const formatted = format(date, "EEE, d MMM yyyy", { locale: enIN });

  return (
    <button
      type="button"
      onClick={() => onPlay(video.id)}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-200 hover:border-primary/40 hover:shadow-lg hover:-translate-y-0.5 text-left"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-muted">
        {video.thumbnail ? (
          <img
            src={video.thumbnail}
            alt=""
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <Play className="h-12 w-12" />
          </div>
        )}
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity group-hover:opacity-100">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/90 text-primary-foreground shadow-lg">
            <Play className="h-6 w-6 ml-0.5" />
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-devanagari line-clamp-2 text-sm font-semibold text-foreground leading-snug">
          {video.title}
        </h3>
        <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="h-3.5 w-3.5 shrink-0 text-primary" />
          <span>{formatted}</span>
        </div>
        <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
          <Play className="h-3 w-3" />
          Play here
        </span>
      </div>
    </button>
  );
}

function UpcomingLiveFallback({ isNoKey }: { isNoKey?: boolean }) {
  return (
    <div className="rounded-2xl border border-border bg-card/80 p-6 md:p-8 text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Youtube className="h-7 w-7" />
      </div>
      <h3 className="font-devanagari text-lg font-semibold text-foreground mb-2">
        Maharashtra Sahajyoga YouTube
      </h3>
      <p className="text-sm text-muted-foreground max-w-md mx-auto mb-4">
        Subscribe to our channel to get notified when we go live. Streams and
        live sessions are available here.
      </p>
      {isNoKey && (
        <p className="text-xs text-muted-foreground max-w-md mx-auto mb-4 p-3 rounded-lg bg-muted/60 border border-border/60 text-left">
          To show upcoming live events here, add{" "}
          <code className="px-1 py-0.5 bg-muted rounded text-foreground">
            VITE_YOUTUBE_API_KEY
          </code>{" "}
          to a <strong>.env</strong> file in the{" "}
          <strong>same folder as package.json</strong> (the app root where you
          run{" "}
          <code className="px-1 py-0.5 bg-muted rounded">npm run dev</code>),
          then restart the dev server.
        </p>
      )}
      <a
        href={MAHARASHTRA_SAHAJAYOGA_CHANNEL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-xl bg-[#FF0000] px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-[#CC0000] hover:shadow-lg transition-all"
      >
        <Youtube className="h-5 w-5" />
        Open channel / Streams
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}

function NoUpcomingEvents() {
  return (
    <div className="rounded-2xl border border-border bg-card/80 p-6 md:p-8 text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <Radio className="h-7 w-7" />
      </div>
      <h3 className="font-devanagari text-lg font-semibold text-foreground mb-2">
        No upcoming live events
      </h3>
      <p className="text-sm text-muted-foreground max-w-md mx-auto mb-5">
        There are no scheduled live streams right now. Subscribe to get notified
        when we go live.
      </p>
      <a
        href={MAHARASHTRA_SAHAJAYOGA_CHANNEL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-xl bg-[#FF0000] px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-[#CC0000] hover:shadow-lg transition-all"
      >
        <Youtube className="h-5 w-5" />
        Open channel / Streams
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}

function ApiErrorCard({ message }: { message?: string }) {
  return (
    <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6 md:p-8 text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <AlertCircle className="h-7 w-7" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">
        Couldn’t load upcoming events
      </h3>
      <p className="text-sm text-muted-foreground max-w-md mx-auto mb-5">
        {message ?? "Check your API key and try again."}
      </p>
      <a
        href={MAHARASHTRA_SAHAJAYOGA_CHANNEL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-xl bg-[#FF0000] px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-[#CC0000] hover:shadow-lg transition-all"
      >
        <Youtube className="h-5 w-5" />
        Open channel / Streams
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}

const MaharashtraSahajyogaPage = () => {
  const [result, setResult] = useState<
    | { status: "ok"; events: UpcomingLiveEvent[] }
    | { status: "no_key" }
    | { status: "error"; message?: string }
    | null
  >(null);
  const [latestResult, setLatestResult] = useState<
    | { status: "ok"; videos: LatestVideo[] }
    | { status: "no_key" }
    | { status: "error"; message?: string }
    | null
  >(null);
  const [loading, setLoading] = useState(true);
  const [latestLoading, setLatestLoading] = useState(true);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setLatestLoading(true);
    const [upcomingData, latestData] = await Promise.all([
      fetchUpcomingLiveEventsForChannel(MAHARASHTRA_SAHAJAYOGA_CHANNEL_HANDLE),
      fetchLatestVideosForChannel(MAHARASHTRA_SAHAJAYOGA_CHANNEL_HANDLE, 5),
    ]);
    setResult(upcomingData);
    setLatestResult(latestData);
    setLoading(false);
    setLatestLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <Layout>
      <section className="py-10 md:py-16 bg-gradient-to-b from-section-alt via-background to-background min-h-screen">
        <div className="max-w-5xl mx-auto px-4 lg:px-6 space-y-8 md:space-y-10">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card/90 backdrop-blur-md shadow-xl px-6 py-7 md:px-10 md:py-9">
            <div className="absolute -top-24 -right-10 w-64 h-64 bg-gradient-to-br from-red-500/25 via-red-400/20 to-orange-400/20 blur-3xl opacity-80 pointer-events-none" />
            <div className="absolute -bottom-20 -left-10 w-56 h-56 bg-gradient-to-tr from-primary/20 via-amber-200/30 to-orange-300/20 blur-3xl opacity-80 pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="space-y-3 md:space-y-4 max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-red-500/10 px-4 py-1.5 text-xs font-medium text-red-600">
                  <Youtube className="h-3.5 w-3.5" />
                  <span>YouTube Channel</span>
                </div>
                <h1 className="text-2xl md:text-3xl lg:text-[32px] font-bold tracking-tight font-devanagari text-foreground">
                  Maharashtra Sahajyoga
                </h1>
                <p className="text-sm md:text-base text-muted-foreground font-devanagari">
                  महाराष्ट्रातील सहजयोग कार्यक्रम, पूजा आणि सेमिनारचे थेट प्रक्षेपण व नवीनतम
                  व्हिडीओ इथे पाहा.
                </p>
              </div>
              <div className="hidden md:flex items-center justify-center">
                <div className="relative">
                  <div className="absolute -inset-3 bg-red-500/20 opacity-60 blur-xl" />
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-background border border-red-500/30 shadow-lg">
                    <Youtube className="h-9 w-9 text-red-600" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Tabs defaultValue="online" className="space-y-6">
            <TabsList className="h-auto p-1.5 rounded-xl">
              <TabsTrigger value="online" className="gap-2 rounded-lg px-4 py-2 text-sm">
                <MonitorPlay className="h-4 w-4" />
                ऑनलाइन
              </TabsTrigger>
              <TabsTrigger value="offline" className="gap-2 rounded-lg px-4 py-2 text-sm">
                <Users className="h-4 w-4" />
                ऑफलाइन
              </TabsTrigger>
            </TabsList>

            <TabsContent value="online" className="mt-0 space-y-8 md:space-y-10">
              {/* Upcoming live events / Streams (YouTube) */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-devanagari text-xl font-bold text-foreground flex items-center gap-2">
                    <Radio className="h-5 w-5 text-primary" />
                    Upcoming live events &amp; streams
                  </h2>
                  <a
                    href={MAHARASHTRA_SAHAJAYOGA_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1"
                  >
                    @{MAHARASHTRA_SAHAJAYOGA_CHANNEL_HANDLE}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                {loading ? (
                  <div className="flex items-center justify-center rounded-2xl border border-border bg-card/60 py-16">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                ) : result?.status === "ok" && result.events.length > 0 ? (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {result.events.map((event) => (
                      <UpcomingLiveCard
                        key={event.id}
                        event={event}
                        onPlay={setPlayingVideoId}
                      />
                    ))}
                  </div>
                ) : result?.status === "ok" ? (
                  <NoUpcomingEvents />
                ) : result?.status === "error" ? (
                  <ApiErrorCard message={result.message} />
                ) : (
                  <UpcomingLiveFallback isNoKey />
                )}
              </div>

              {/* Last 5 completed uploads */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-devanagari text-xl font-bold text-foreground flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    Last 5 completed uploads
                  </h2>
                  <a
                    href={MAHARASHTRA_SAHAJAYOGA_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1"
                  >
                    @{MAHARASHTRA_SAHAJAYOGA_CHANNEL_HANDLE}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                {latestLoading ? (
                  <div className="flex items-center justify-center rounded-2xl border border-border bg-card/60 py-12">
                    <Loader2 className="h-6 w-6 animate-spin text-primary" />
                  </div>
                ) : latestResult?.status === "ok" && latestResult.videos.length > 0 ? (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {latestResult.videos.map((video) => (
                      <LatestVideoCard
                        key={video.id}
                        video={video}
                        onPlay={setPlayingVideoId}
                      />
                    ))}
                  </div>
                ) : latestResult?.status === "ok" ? (
                  <p className="text-sm text-muted-foreground text-center py-6">
                    No videos found.
                  </p>
                ) : null}
              </div>
            </TabsContent>

            <TabsContent value="offline" className="mt-0 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-devanagari text-xl font-bold text-foreground flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  In-person events &amp; pujas
                </h2>
              </div>
              <OfflineEventsGrid events={maharashtraSahajyogaOfflineEvents} />
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <VideoPlayerDialog
        videoId={playingVideoId}
        onOpenChange={(open) => {
          if (!open) setPlayingVideoId(null);
        }}
      />
    </Layout>
  );
};

export default MaharashtraSahajyogaPage;
