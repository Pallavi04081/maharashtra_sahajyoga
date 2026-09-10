import { Calendar, MapPin, ExternalLink, CalendarX } from "lucide-react";

export interface OfflineEvent {
  title: string;
  location: string;
  date: string;
  image: string;
  link?: string;
}

const OfflineEventCard = ({ event }: { event: OfflineEvent }) => {
  const Wrapper = event.link ? "a" : "div";
  const wrapperProps = event.link
    ? { href: event.link, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-200 hover:border-primary/40 hover:shadow-lg hover:-translate-y-0.5"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-muted">
        <img
          src={event.image}
          alt={event.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-devanagari line-clamp-2 text-sm font-semibold text-foreground leading-snug">
          {event.title}
        </h3>
        <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
          <Calendar className="h-3.5 w-3.5 shrink-0 text-primary" />
          <span>{event.date}</span>
        </div>
        <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground font-devanagari">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
          <span>{event.location}</span>
        </div>
        {event.link && (
          <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-primary">
            View details
            <ExternalLink className="h-3 w-3" />
          </span>
        )}
      </div>
    </Wrapper>
  );
};

const EmptyOfflineState = () => (
  <div className="rounded-2xl border border-border bg-card/80 p-6 md:p-8 text-center">
    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
      <CalendarX className="h-7 w-7" />
    </div>
    <h3 className="font-devanagari text-lg font-semibold text-foreground mb-2">
      कोणतेही ऑफलाइन कार्यक्रम नाहीत
    </h3>
    <p className="text-sm text-muted-foreground max-w-md mx-auto">
      No offline events scheduled right now. Please check back soon.
    </p>
  </div>
);

const OfflineEventsGrid = ({ events }: { events: OfflineEvent[] }) => {
  if (events.length === 0) return <EmptyOfflineState />;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((event, i) => (
        <OfflineEventCard key={`${event.title}-${i}`} event={event} />
      ))}
    </div>
  );
};

export default OfflineEventsGrid;
