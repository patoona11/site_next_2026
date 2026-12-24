// One-time repair for the two faculty news articles published on 24 December 2026.
// Run on the Ubuntu server with its existing admin environment, before rebuilding.
const origin = "http://127.0.0.1:3100";
const api = `${origin}/home/api/admin`;
const repairs = [
  {
    title: "วิษณุเกมส์ 2569 ปิดการแข่งขัน รวมพลังนักศึกษา 6 คณะสี",
    image: "https://yilykitsmvlhmgjaexvx.supabase.co/storage/v1/object/public/cms-media/content/1798102334378-543bb08b-e8fa-446e-a8d0-123ff3977d9c.jpg",
    externalUrl: "https://www.facebook.com/permalink.php?story_fbid=pfbid02pFeSksCNaFVk5KPdUtUGgiYHVQPuRhsy19e3YzmVM4H46BWcVep9NswJfm6dt1bBl&id=100057388091241",
  },
  {
    title: "คณะเทคโนโลยีอุตสาหกรรมร่วมยินดีอธิการบดี มนพ. ได้รับแต่งตั้งเป็นกรรมการ ทปอ.",
    image: "https://yilykitsmvlhmgjaexvx.supabase.co/storage/v1/object/public/cms-media/content/1798102454849-4d7328bd-d5c5-4399-9e50-82aea2771d25.jpg",
    externalUrl: "https://www.facebook.com/permalink.php?story_fbid=pfbid0DLLzgNtyYw9FM2NKuw7tecNQnmoZYEwBpSMwDmXDN5LUHaem2Y41g5Sa6ncGsjPbl&id=100057388091241",
  },
];

async function request(url, action, options = {}) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`${action}: HTTP ${response.status}`);
  return response;
}

async function main() {
  const password = process.env.ADMIN_PASSWORD?.trim();
  if (!password) throw new Error("ADMIN_PASSWORD is missing from the server environment.");
  const login = await request(`${api}/auth/`, "Admin login", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: origin },
    body: JSON.stringify({ username: process.env.ADMIN_USERNAME?.trim() || "admin", password }),
  });
  const cookie = login.headers.get("set-cookie")?.split(";")[0];
  if (!cookie) throw new Error("Admin session cookie was not returned.");

  const headers = { "Content-Type": "application/json", Origin: origin, Cookie: cookie };
  const readPosts = async () => (await (await request(`${api}/posts/`, "Read news", { headers })).json()).posts;
  const posts = await readPosts();
  for (const repair of repairs) {
    const matches = posts.filter((post) => post.title === repair.title);
    if (matches.length !== 1) throw new Error(`Expected exactly one article: ${repair.title}`);
    const post = matches[0];
    if ((post.image && post.image !== repair.image) || (post.externalUrl && post.externalUrl !== repair.externalUrl)) {
      throw new Error(`Article already has different media or link: ${repair.title}`);
    }
  }

  for (const repair of repairs) {
    const post = posts.find((item) => item.title === repair.title);
    if (post.image === repair.image && post.externalUrl === repair.externalUrl) continue;
    await request(`${api}/posts/`, `Update ${repair.title}`, {
      method: "PUT",
      headers,
      body: JSON.stringify({ ...post, image: repair.image, externalUrl: repair.externalUrl }),
    });
  }

  const updated = await readPosts();
  for (const repair of repairs) {
    const post = updated.find((item) => item.title === repair.title);
    if (post?.image !== repair.image || post.externalUrl !== repair.externalUrl) {
      throw new Error(`Verification failed: ${repair.title}`);
    }
    console.log(`Updated and verified: ${repair.title}`);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
