// Design Ref: §9.2 — bkend.ai 클라이언트 초기화
// TODO: bkend.ai SDK 연동 후 실제 구현으로 교체

const BKEND_URL = process.env.NEXT_PUBLIC_BKEND_URL || "";
const BKEND_API_KEY = process.env.BKEND_API_KEY || "";
const BKEND_PROJECT_ID = process.env.NEXT_PUBLIC_BKEND_PROJECT_ID || "";

interface BkendConfig {
  url: string;
  apiKey: string;
  projectId: string;
}

function getConfig(): BkendConfig {
  return {
    url: BKEND_URL,
    apiKey: BKEND_API_KEY,
    projectId: BKEND_PROJECT_ID,
  };
}

// 임시 로컬 스토리지 기반 구현 (bkend 연동 전)
export async function saveToTable<T extends Record<string, unknown>>(
  table: string,
  data: T
): Promise<T & { id: string; created_at: string }> {
  const config = getConfig();

  if (config.url && config.apiKey) {
    const res = await fetch(`${config.url}/api/tables/${table}/rows`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.apiKey}`,
        "X-Project-Id": config.projectId,
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`bkend save failed: ${res.statusText}`);
    return res.json();
  }

  // 로컬 폴백: API route에서 메모리/파일 저장
  const id = crypto.randomUUID();
  return {
    ...data,
    id,
    created_at: new Date().toISOString(),
  };
}

export async function queryTable<T>(
  table: string,
  params?: Record<string, string>
): Promise<T[]> {
  const config = getConfig();

  if (config.url && config.apiKey) {
    const query = params
      ? "?" + new URLSearchParams(params).toString()
      : "";
    const res = await fetch(
      `${config.url}/api/tables/${table}/rows${query}`,
      {
        headers: {
          Authorization: `Bearer ${config.apiKey}`,
          "X-Project-Id": config.projectId,
        },
      }
    );
    if (!res.ok) throw new Error(`bkend query failed: ${res.statusText}`);
    return res.json();
  }

  return [];
}
