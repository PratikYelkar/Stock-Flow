import { stackServerApp } from "@/stack/server";
import { redirect } from "next/navigation";

export async function getCurrentUser() {
  try {
    const user = await stackServerApp.getUser({ or: "return-null" });
    if (!user) {
      redirect("/sign-in");
    }
    return user;
  } catch (error) {
    redirect("/sign-in");
  }
}