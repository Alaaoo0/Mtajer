const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const email = process.argv[2];
  if (!email) {
    console.log("❌ يا boss man، لازم تكتب الإيميل! مثال: node make-admin.js alaa0.ro0@gmail.com");
    return;
  }
  
  try {
    const user = await prisma.user.update({
      where: { email: email },
      data: { role: 'ADMIN' }
    });
    console.log(`✅ fuck yeah! الحساب ${user.email} صار أدمن!`);
  } catch (e) {
    console.log("❌ الإيميل مش موجود، تأكد إنك سجلت بيه الأول.");
  }
}

main().finally(() => prisma.$disconnect());
