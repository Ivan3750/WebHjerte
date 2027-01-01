// Adminens læsning og skrivning. Med GITHUB_TOKEN gemmes ændringer som commits i GitHub (Vercel bygger så sitet
// igen). Uden token skrives der direkte til filerne – kun til lokal udvikling.
import { readFile, writeFile, readdir, unlink, mkdir } from "node:fs/promises";
import path from "node:path";

const token = () => process.env.GITHUB_TOKEN;
const repo = () => process.env.GITHUB_REPO || "Ivan3750/WebHjerte";
const branch = () => process.env.GITHUB_BRANCH || "main";

export const canWrite = () => Boolean(token()) || !process.env.VERCEL;
export const storeInfo = () => (token() ? `GitHub: ${repo()} (${branch()})` : "Lokale filer");

export class StoreError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.status = status;
  }
}

async function github(file, options = {}) {
  const url = `https://api.github.com/repos/${repo()}/contents/${file}${options.method ? "" : `?ref=${encodeURIComponent(branch())}`}`;
  const res = await fetch(url, {
    ...options,
    cache: "no-store",
    headers: { Authorization: `Bearer ${token()}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
  });
  if (res.status === 409 || res.status === 422) throw new StoreError("Filen er ændret siden du åbnede den. Genindlæs og prøv igen.", 409);
  if (res.status === 404) throw new StoreError("Ikke fundet i GitHub (tjek GITHUB_REPO, GITHUB_BRANCH og tokenets rettigheder).", 404);
  if (!res.ok) throw new StoreError(`GitHub svarede ${res.status}`, 502);
  return res.json();
}

const local = (file) => path.join(process.cwd(), file);

export async function listPosts() {
  if (!token()) {
    const names = (await readdir(local("content/blog"))).filter((n) => n.endsWith(".json"));
    return Promise.all(names.map(async (n) => ({ ...JSON.parse(await readFile(local(`content/blog/${n}`), "utf8")), sha: "" })));
  }
  const files = (await github("content/blog")).filter((f) => f.name.endsWith(".json"));
  return Promise.all(
    files.map(async (f) => {
      const file = await github(f.path);
      return { ...JSON.parse(Buffer.from(file.content, "base64").toString("utf8")), sha: file.sha };
    }),
  );
}

/** content: Buffer. sha tom = ny fil (GitHub afviser, hvis den allerede findes). */
export async function saveFile(file, content, sha, message) {
  if (!canWrite()) throw new StoreError("GITHUB_TOKEN mangler, så der kan ikke gemmes.", 503);
  if (!token()) {
    await mkdir(path.dirname(local(file)), { recursive: true });
    await writeFile(local(file), content, sha === "" ? undefined : { flag: "w" });
    return "";
  }
  const body = { message, branch: branch(), content: content.toString("base64"), ...(sha ? { sha } : {}) };
  return (await github(file, { method: "PUT", body: JSON.stringify(body) })).content.sha;
}

export async function deleteFile(file, sha, message) {
  if (!canWrite()) throw new StoreError("GITHUB_TOKEN mangler, så der kan ikke slettes.", 503);
  if (!token()) return unlink(local(file));
  await github(file, { method: "DELETE", body: JSON.stringify({ message, branch: branch(), sha }) });
}
