// import { getServerSession } from "next-auth";
// import { authOptions } from "@/lib/auth";
// import { redirect } from "next/navigation";
// import { prisma } from "@/lib/prisma";
// import DashboardClient from "@/components/DashboardClient";

// export default async function DashboardPage() {
//   const session = await getServerSession(authOptions);

//   if (!session?.user?.id) {
//     redirect("/login");
//   }

//   const tasks = await prisma.task.findMany({
//     where: { userId: session.user.id },
//     orderBy: { createdAt: "desc" },
//   });

//   // Serialize dates for client component
//   const serializedTasks = tasks.map((task) => ({
//     ...task,
//     createdAt: task.createdAt.toISOString(),
//     updatedAt: task.updatedAt.toISOString(),
//   }));

//   return (
//     <DashboardClient
//       initialTasks={serializedTasks}
//       userName={session.user.name ?? "User"}
//     />
//   );
// }


import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import DashboardClient from "@/components/DashboardClient";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const tasks = await prisma.task.findMany({
    where: { userId: session!.user.id },
    orderBy: { createdAt: "desc" },
  });

  const serializedTasks = tasks.map((task: any) => ({
    ...task,
    createdAt: task.createdAt.toISOString(),
    updatedAt: task.updatedAt.toISOString(),
  }));

  return (
    <DashboardClient
      initialTasks={serializedTasks}
      userName={session!.user.name ?? "User"}
    />
  );
}