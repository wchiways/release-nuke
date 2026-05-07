import { Helmet } from "react-helmet-async";
import type { Release } from "../lib/types";

interface SEOProps {
  latest?: Release;
}

export function SEO({ latest }: SEOProps) {
  const title = latest
    ? `Nuke v${latest.version} Release`
    : "Nuke Release";

  const description = latest?.changes?.length
    ? latest.changes.map((c) => c.text).join("; ").slice(0, 160)
    : "Nuke 公开发布页 - 版本信息、更新日志与下载入口";

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Nuke Release" />
      <link rel="canonical" href={window.location.origin} />
    </Helmet>
  );
}
