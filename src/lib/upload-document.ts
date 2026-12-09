export type DocumentUpload = { url: string; fields: Record<string, string> };

export async function uploadDocument(file: File, { url, fields }: DocumentUpload) {
  const form = new FormData();
  for (const [key, value] of Object.entries(fields)) form.append(key, value);
  form.append("file", file);

  const response = await fetch(url, { method: "POST", body: form });
  if (!response.ok) throw new Error(`Document upload failed: ${response.status}`);
}
