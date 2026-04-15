import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import * as client from '../generated/prisma/client';
import * as dotenv from 'dotenv';

dotenv.config();

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is not defined in .env file');
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new client.PrismaClient({ adapter });

async function main() {
  await prisma.subSkill.deleteMany({});
  await prisma.skill.deleteMany({});
  await prisma.category.deleteMany({});
  await prisma.specialization.deleteMany({});
  await prisma.language.deleteMany({});
  await prisma.tag.deleteMany({});
  await prisma.workerExternalProfile.deleteMany({});
  await prisma.workerProfileDetail.deleteMany({});
  await prisma.workerProfile.deleteMany({});
  await prisma.customerProfile.deleteMany({});
  await prisma.companyDetails.deleteMany({});
  await prisma.user.deleteMany({});

  await prisma.category.createMany({
    data: [
      { id: 1, name: 'برمجة وتطوير' },
      { id: 2, name: 'تصميم وجرافيك' },
      { id: 3, name: 'تسويق ومبيعات' },
      { id: 4, name: 'كتابة وترجمة' },
      { id: 5, name: 'هندسة وعمارة' },
      { id: 6, name: 'حرف وصيانة منزلية' },
      { id: 7, name: 'خدمات طبية' },
      { id: 8, name: 'استشارات قانونية ومالية' },
      { id: 9, name: 'تعليم وتدريب' },
      { id: 10, name: 'توصيل ونقل' },
    ],
    skipDuplicates: true,
  });

  await prisma.skill.createMany({
    data: [
      { id: 1, name: 'أشغال التقنية والبرمجة' },
      { id: 2, name: 'أشغال التصميم والفنون' },
      { id: 3, name: 'أشغال التسويق والمبيعات' },
      { id: 4, name: 'أشغال الهندسة والعمارة' },
      { id: 5, name: 'أشغال الصيانة والخدمات المنزلية' },
      { id: 6, name: 'أشغال الرعاية والخدمات الطبية' },
      { id: 7, name: 'أشغال الاستشارات والأعمال' },
      { id: 8, name: 'أشغال التعليم والتدريب' },
      { id: 9, name: 'أشغال النقل والتوصيل' },
      { id: 10, name: 'أشغال الضيافة والخدمات' },
    ],
    skipDuplicates: true,
  });

  await prisma.subSkill.createMany({
    data: [
      { name: 'تطوير تطبيقات الويب (React & Next.js)', skillId: 1 },
      { name: 'برمجة السيرفرات (Node.js & NestJS)', skillId: 1 },
      { name: 'علم البيانات والذكاء الاصطناعي', skillId: 1 },
      { name: 'الأمن السيبراني', skillId: 1 },
      { name: 'الحوسبة السحابية (DevOps & AWS)', skillId: 1 },
      { name: 'تصميم الهوية البصرية والشعارات', skillId: 2 },
      { name: 'تصميم واجهة المستخدم UI/UX', skillId: 2 },
      { name: 'التصميم ثلاثي الأبعاد والظهار المعماري', skillId: 2 },
      { name: 'تصميم الموشن جرافيك', skillId: 2 },
      { name: 'التصوير الفوتوغرافي', skillId: 2 },
      { name: 'تحسين محركات البحث SEO', skillId: 3 },
      { name: 'إدارة منصات التواصل الاجتماعي', skillId: 3 },
      { name: 'إدارة إعلانات جوجل والمنصات', skillId: 3 },
      { name: 'التسويق عبر البريد الإلكتروني', skillId: 3 },
      { name: 'التصميم الداخلي والديكور', skillId: 4 },
      { name: 'الهندسة المدنية', skillId: 4 },
      { name: 'الرسم الهندسي (AutoCAD & Revit)', skillId: 4 },
      { name: 'أعمال السباكة', skillId: 5 },
      { name: 'التمديدات الكهربائية', skillId: 5 },
      { name: 'أعمال النجارة', skillId: 5 },
      { name: 'صيانة أنظمة التكييف HVAC', skillId: 5 },
      { name: 'العلاج الطبيعي', skillId: 6 },
      { name: 'التحاليل الطبية', skillId: 6 },
      { name: 'التمريض والرعاية الصحية', skillId: 6 },
      { name: 'استراتيجيات الأعمال', skillId: 7 },
      { name: 'المحاسبة المالية', skillId: 7 },
      { name: 'إدارة المشاريع (PMP)', skillId: 7 },
      { name: 'تدريس اللغة الإنجليزية', skillId: 8 },
      { name: 'تدريس الرياضيات والعلوم', skillId: 8 },
      { name: 'توصيل الطلبات', skillId: 9 },
      { name: 'إعداد الطعام والطبخ', skillId: 10 },
    ],
    skipDuplicates: true,
  });

  await prisma.specialization.createMany({
    data: [
      { name: 'مطور ويب متكامل' },
      { name: 'مهندس بنية سحابية' },
      { name: 'مصمم هوية بصرية' },
      { name: 'كهربائي منشآت' },
      { name: 'مدير محتوى تسويقي' },
      { name: 'سباك تمديدات' },
      { name: 'محلل مالي للشركات' },
      { name: 'خبير ذكاء اصطناعي' },
      { name: 'متخصص إنتاج فيديو' },
    ],
    skipDuplicates: true,
  });

  await prisma.language.createMany({
    data: [
      { name: 'العربية' },
      { name: 'الإنجليزية' },
      { name: 'الفرنسية' },
      { name: 'الإسبانية' },
      { name: 'الألمانية' },
      { name: 'الصينية' },
      { name: 'التركية' },
      { name: 'الإيطالية' },
    ],
    skipDuplicates: true,
  });

  await prisma.tag.createMany({
    data: [
      {
        name: 'هوية موثقة',
        imageUrl: 'https://cdn-icons-png.flaticon.com/512/7641/7641727.png',
      },
      {
        name: 'الأعلى تقييماً بلس',
        imageUrl: 'https://cdn-icons-png.flaticon.com/512/2107/2107957.png',
      },
      {
        name: 'سرعة الاستجابة',
        imageUrl: 'https://cdn-icons-png.flaticon.com/512/3241/3241555.png',
      },
      {
        name: 'مستوى خبير',
        imageUrl: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
      },
      {
        name: 'متاح الآن',
        imageUrl: 'https://cdn-icons-png.flaticon.com/512/5610/5610944.png',
      },
      {
        name: 'موهبة صاعدة',
        imageUrl: 'https://cdn-icons-png.flaticon.com/512/1042/1042680.png',
      },
    ],
    skipDuplicates: true,
  });

  await prisma.workerExternalProfile.createMany({
    data: [
      {
        platform: 'Upwork',
        logoUrl: 'https://cdn.worldvectorlogo.com/logos/upwork.svg',
        profileUrl: 'https://www.upwork.com/freelancers/',
        workerProfileDetailId: 0,
      },
      {
        platform: 'LinkedIn',
        logoUrl: 'https://cdn.worldvectorlogo.com/logos/linkedin-icon-2.svg',
        profileUrl: 'https://www.linkedin.com/in/',
        workerProfileDetailId: 0,
      },
      {
        platform: 'GitHub',
        logoUrl: 'https://cdn.worldvectorlogo.com/logos/github-icon-1.svg',
        profileUrl: 'https://github.com/',
        workerProfileDetailId: 0,
      },
      {
        platform: 'Behance',
        logoUrl: 'https://cdn.worldvectorlogo.com/logos/behance-1.svg',
        profileUrl: 'https://www.behance.net/',
        workerProfileDetailId: 0,
      },
      {
        platform: 'Dribbble',
        logoUrl: 'https://cdn.worldvectorlogo.com/logos/dribbble-icon-1.svg',
        profileUrl: 'https://dribbble.com/',
        workerProfileDetailId: 0,
      },
      {
        platform: 'Stack Overflow',
        logoUrl:
          'https://cdn.worldvectorlogo.com/logos/stack-overflow-icon.svg',
        profileUrl: 'https://stackoverflow.com/users/',
        workerProfileDetailId: 0,
      },
    ],
    skipDuplicates: true,
  });

  console.log('✅ Seed data inserted successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

//npx tsx prisma/seed.ts
