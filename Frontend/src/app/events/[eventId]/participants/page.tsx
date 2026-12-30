import { RoutePlaceholder } from "@/components/route-placeholder";

export default async function ParticipantsPage({ params }: { params: Promise<{ eventId: string }> }) {
  const { eventId } = await params;
  return <RoutePlaceholder title="অংশগ্রহণকারীরা" description={`ইভেন্ট আইডি: ${eventId}`} />;
}
