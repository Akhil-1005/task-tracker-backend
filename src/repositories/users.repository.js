import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const UserRepository = {
  create: async (data) => {
    return prisma.user.create({ data });
  },
  findById: (id) =>
    prisma.user.findUnique({
      where: { id: Number(id) },
    }),
  findAll: async ({ offset, limit, page }) => {
    const [users, total] = await Promise.all([
      prisma.user.findMany({
        skip: offset,
        take: limit,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          salary: true,
          createdAt: true,
        },
      }),
      prisma.user.count(),
    ]);

    return {
      data: users,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  },
  update: (id, data) =>
    prisma.user.update({
      where: { id: Number(id) },
      data,
    }),
  delete: (id) =>
    prisma.user.delete({
      where: { id: Number(id) },
    }),
  findByEmail: async (email) => {
    return prisma.user.findUnique({
      where: { email: String(email) },
      select: {
        id: true,
        email: true,
        name: true,
        password: true,
        role: true,
      },
    });
  }

};
