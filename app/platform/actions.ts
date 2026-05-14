"use server";

import { redirect } from "next/navigation";

type PlatformAuditState = {
  error?: string;
  progressUrl?: string;
  reportUrl?: string;
  rootDomain?: string;
  runId?: number;
};

export async function requestPlatformAudit(_previousState: PlatformAuditState, formData: FormData): Promise<PlatformAuditState> {
  const url = String(formData.get("url") ?? "").trim();
  if (!url) {
    return { error: "Enter a website URL." };
  }

  const dashboardUrl = process.env.AEO_DASHBOARD_URL ?? "http://localhost:3002";
  const token = process.env.PLATFORM_AUDIT_API_TOKEN;
  let reportUrl = "";

  try {
    const response = await fetch(`${dashboardUrl.replace(/\/$/, "")}/api/platform-audit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify({ url }),
      cache: "no-store"
    });

    const data = (await response.json()) as {
      error?: string;
      progressUrl?: string;
      reportUrl?: string;
      rootDomain?: string;
      runId?: number;
    };
    if (!response.ok || !data.progressUrl || !data.reportUrl) {
      return { error: data.error ?? "Unable to start audit." };
    }

    reportUrl = data.reportUrl;
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Unable to reach the audit service." };
  }

  redirect(reportUrl);
}
