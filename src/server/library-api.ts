import "server-only";
import { getUser } from "@/server/session";

export async function respondToUser<T>(run: (userId: string) => Promise<T>) {
  try {
    const user = await getUser();
    if (!user) return Response.json({ error: "Log in to use your library." }, { status: 401 });
    return Response.json(await run(user.id));
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Your library did not save. Try again in a moment." }, { status: 502 });
  }
}
