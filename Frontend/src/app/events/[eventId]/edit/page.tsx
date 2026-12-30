import { RoutePlaceholder } from "@/components/route-placeholder";

export default async function EditEventPage({ params }: { params: Promise<{ eventId: string }> }) {
  const { eventId } = await params;
  return <RoutePlaceholder title="ইভেন্ট সম্পাদনা" description={`ইভেন্ট আইডি: ${eventId}`} />;
}
