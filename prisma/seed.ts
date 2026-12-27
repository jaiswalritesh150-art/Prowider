import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const db = new PrismaClient();
async function main() {
  for (const id of [1, 2, 3]) {
    await db.service.upsert({ where: { id }, update: {}, create: { id, name: `Service ${id}` } });
    await db.allocationCursor.upsert({ where: { serviceId: id }, update: {}, create: { serviceId: id } });
  }
  for (let id = 1; id <= 8; id++) {
    await db.provider.upsert({ where: { id }, update: {}, create: { id, name: `Provider ${id}` } });
    for (const serviceId of [id <= 4 ? 1 : 2, 3])
      await db.providerService.upsert({ where: { providerId_serviceId: { providerId: id, serviceId } }, update: {}, create: { providerId: id, serviceId } });
  }
  const email = process.env.ADMIN_EMAIL?.toLowerCase(), pw = process.env.ADMIN_PASSWORD;
  if (!email || !pw || pw.length < 12) throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD (12+ characters)");
  await db.user.upsert({ where: { email }, update: {}, create: { email, name: "Admin", passwordHash: await bcrypt.hash(pw, 12), role: "ADMIN", status: "ACTIVE" } });
}
main().finally(() => db.$disconnect());
