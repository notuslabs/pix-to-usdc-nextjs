"use client";

import dynamic from "next/dynamic";

export const PixPage = dynamic(() => import("./pix-app").then(({ PixApp }) => PixApp), {
  ssr: false,
  loading: () => <p className="text-sm text-neutral-600">Loading…</p>,
});
