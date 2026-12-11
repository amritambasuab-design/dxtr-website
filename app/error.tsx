"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/layout";
import { Eyebrow, Heading, Lead } from "@/components/ui/typography";
import { errorCopy } from "@/content/errors";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const c = errorCopy.error;
  return (
    <Section labelledBy="err-title">
      <div className="max-w-2xl" role="alert">
        <Eyebrow className="mb-5">{c.eyebrow}</Eyebrow>
        <Heading level={1} size="lg" id="err-title">
          {c.title}
        </Heading>
        <Lead className="mt-6">{c.body}</Lead>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button onClick={() => retry()}>{c.retry}</Button>
          <Button href="/" variant="secondary">
            {c.home}
          </Button>
        </div>
      </div>
    </Section>
  );
}
