import { headers } from "next/headers";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { signOutAction } from "@/actions/auth";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = await prisma.users.findFirst({
    where: {
      id : session?.user.id
    }
  })

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-muted/40 p-6">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl text-center">
              TradePortal
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Link href="/login">
              <Button className="w-full" size="lg">
                Sign In
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 p-6">
      <Card className="w-full max-w-lg shadow-lg">
        <CardHeader className="flex items-baseline-last">
          <CardTitle className="text-2xl">
            Welcome 

          </CardTitle>
           <p>{user?.firstname} {user?.lastname}</p>
        </CardHeader>

        <CardContent className="flex flex-col gap-6">
          <div className="text-sm text-muted-foreground">
            User ID: <span className="font-mono">{session.user.id}</span>
          </div>
          <div className="text-sm text-muted-foreground">
            User email: <span className="font-mono">{user?.email}</span>
          </div>

          <form action={signOutAction}>
            <Button type="submit" variant="destructive" className="w-full">
              Logout
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}