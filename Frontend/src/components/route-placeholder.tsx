import React from "react";

export function RoutePlaceholder({
  title = "Coming Soon",
  description = "This section is under development.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="container mx-auto max-w-2xl py-16 px-4 text-center">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
