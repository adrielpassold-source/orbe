import { GOOGLE_CONFIG } from "@/google/config";

export async function googleRequest<T>(
  action: string,
  body: Record<string, unknown> = {}
): Promise<T> {

  console.log("ACTION:", action);

  const response = await fetch(GOOGLE_CONFIG.url, {
    method: "POST",
    cache: "no-store",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify({
      action,
      ...body,
    }),
  });

  const text = await response.text();

  console.log("RESPOSTA:", text);

  const json = JSON.parse(text);

  if (
    typeof json === "object" &&
    !Array.isArray(json) &&
    json.erro
  ) {
    console.error("AÇÃO QUE FALHOU:", action);
    throw new Error(json.mensagem);
  }

  return (json.dados ?? json) as T;
}