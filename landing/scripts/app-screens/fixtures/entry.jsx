import AppLayout from "@/app/(app)/layout";
import LibraryPage from "@/app/(app)/library/page";
import ProgressPage from "@/app/(app)/progress/page";
import SkillPage from "@/app/(app)/skill/[skillId]/page";
import TodayPage from "@/app/(app)/today/page";
import messages from "@/lib/i18n/it.json";
import { NextIntlClientProvider } from "next-intl";
import React from "react";
import { createRoot } from "react-dom/client";
import { featuredSkillId } from "./data.js";

const screens = {
  today: { path: "/today", load: () => TodayPage() },
  skill: {
    path: `/skill/${featuredSkillId}`,
    load: () =>
      SkillPage({
        params: Promise.resolve({ skillId: featuredSkillId }),
        searchParams: Promise.resolve({}),
      }),
  },
  library: {
    path: "/library",
    load: () => LibraryPage({ searchParams: Promise.resolve({ d: "taichi" }) }),
  },
  progress: { path: "/progress", load: () => ProgressPage() },
};

// Il renderer client non esegue i Server Component asincroni annidati
// (es. le sezioni in Suspense di Progressi): li risolve prima del render.
async function resolveServerTree(node) {
  if (Array.isArray(node)) return Promise.all(node.map(resolveServerTree));
  if (!React.isValidElement(node)) return node;
  const { type, props } = node;
  if (typeof type === "function" && type.constructor.name === "AsyncFunction") {
    return resolveServerTree(await type(props));
  }
  if (props?.children !== undefined && typeof props.children !== "function") {
    return React.cloneElement(node, {
      children: await resolveServerTree(props.children),
    });
  }
  return node;
}

const screen =
  screens[new URLSearchParams(location.search).get("screen") ?? "today"];
window.__path = screen.path;
const content = await resolveServerTree(await screen.load());

createRoot(document.getElementById("root")).render(
  <NextIntlClientProvider locale="it" messages={messages} timeZone="Europe/Rome">
    <AppLayout>{content}</AppLayout>
  </NextIntlClientProvider>,
);

requestAnimationFrame(() =>
  requestAnimationFrame(() => {
    window.__ready = true;
  }),
);
