import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
export const TaskRepository = {
  findById: (id) => {
    return prisma.task.findUnique({
      where: { id: Number(id) },
    });
  },
  create: (data) => {
    return prisma.task.create({
      data,
    })
  },
  findAll: async ({ limit, offset, page, userId }) => {
    const tasks = await prisma.$queryRaw`
    SELECT
      t.id,
      t.title,
      t.description,
      t."assignedToId",
      u.name AS "assignedToName",
      t.status,
      t.priority,
      t."createdAt",
      CASE
        WHEN t."assignedToId" = ${userId} THEN true
        ELSE false
      END AS "myTask"
    FROM "Task" t
    LEFT JOIN "User" u
      ON u.id = t."assignedToId"
    ORDER BY t."createdAt" DESC
    OFFSET ${offset}
    LIMIT ${limit};
  `;

    const [{ count }] = await prisma.$queryRaw`
    SELECT COUNT(*)::int AS count FROM "Task";
  `;

    return {
      data: tasks,
      pagination: {
        page,
        limit,
        total: count,
        totalPages: Math.ceil(count / limit),
      },
    };
  },

  update: (id, data) => {
    return prisma.task.update({
      where: {   id: Number(id), },
      data,
    })
  },
  delete:(id)=>{
    return prisma.task.delete({
      where :{id:Number(id)}
    })
  }

}