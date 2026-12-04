import "server-only";

import prisma from "@/lib/prisma";

export const getUserByEmail = async (email: string) => {
  try {
    return prisma.user.findUnique({
      select: { email: true, id: true },
      where: { email },
    });
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to fetch user by email.");
  }
};

export const getAllUsers = async () => {
  try {
    return prisma.user.findMany({
      orderBy: { name: "asc" },
    });
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to fetch users.");
  }
};
