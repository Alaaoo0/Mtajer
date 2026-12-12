const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.argv[2];
  if (!adminEmail) {
    console.log("❌ يا boss man، لازم تحدد إيميلك عشان نخليه هو الأدمن الوحيد! مثال: node fix-roles.js your@email.com");
    return;
  }

  console.log("⏳ جاري إرجاع كل الحسابات إلى تاجر...");
  await prisma.user.updateMany({
    data: { role: 'MERCHANT' }
  });
  console.log("✅ تم إرجاع الجميع لتاجر.");

  console.log(`⏳ جاري ترقية الإيميل ${adminEmail} إلى أدمن...`);
  try {
    const user = await prisma.user.update({
      where: { email: adminEmail },
      data: { role: 'ADMIN' }
    });
    console.log(`✅ fuck yeah! الحساب ${user.email} صار الأدمن الوحيد للمنصة!`);
  } catch (e) {
    console.log("❌ الإيميل مش موجود بالداتا بيز! تأكد إنك مسجل دخول بيه.");
  }
}

main().finally(() => prisma.$disconnect());
