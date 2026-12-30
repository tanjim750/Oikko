import { RoutePlaceholder } from "@/components/route-placeholder";

export default async function EventDetailsPage({ params }: { params: Promise<{ eventId: string }> }) {
  const { eventId } = await params;
  return <RoutePlaceholder title="ইভেন্টের বিস্তারিত" description={`ইভেন্ট আইডি: ${eventId}`} />;
}
