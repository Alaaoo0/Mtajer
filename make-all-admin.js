const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log("⏳ جاري تحويل كل الحسابات إلى أدمن...");
  const result = await prisma.user.updateMany({
    data: { role: 'ADMIN' }
  });
  console.log(`✅ fuck yeah! تم تحويل ${result.count} حساب إلى أدمن بنجاح!`);
}

main().finally(() => prisma.$disconnect());
