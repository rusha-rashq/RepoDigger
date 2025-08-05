import { db } from "~/server/db";
import { clerkClient } from "@clerk/nextjs/server";
import { notFound, redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";

const SyncUser = async () => {
    const { userId } = await auth()
    if (!userId) {
        throw new Error("User not found");
    }

    const client = await clerkClient();
    const user = await client.users.getUser(userId);
    if (!user.emailAddresses[0]?.emailAddress) {
        return notFound();
    }

    await db.user.upsert({
        where: { emailAddresses: user.emailAddresses[0]?.emailAddress ?? "" },
        create: {
            id: userId,
            emailAddresses: user.emailAddresses[0]?.emailAddress ?? "",
            imageUrl: user.imageUrl,
            firstName: user.firstName,
            lastName: user.lastName,
        },
        update: {
            imageUrl: user.imageUrl,
            firstName: user.firstName,
            lastName: user.lastName,
        },
    });
    return redirect("/dashboard");
}

export default SyncUser;