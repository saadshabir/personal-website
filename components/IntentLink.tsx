"use client";

import Link from "next/link";
import { useState, type ComponentProps } from "react";

type Props = Pick<ComponentProps<typeof Link>, "href" | "className" | "children">;

export default function IntentLink(props: Props) {
  const [prefetch, setPrefetch] = useState(false);
  const enablePrefetch = () => setPrefetch(true);

  return (
    <Link
      {...props}
      prefetch={prefetch ? null : false}
      onMouseEnter={enablePrefetch}
      onFocus={enablePrefetch}
      onTouchStart={enablePrefetch}
    />
  );
}
