import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import * as client from '../generated/prisma/client';
import bcrypt from 'bcryptjs';
import { logger } from '@/lib/logger';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new client.PrismaClient({ adapter });

// ─── helpers ──────────────────────────────────────────────────────────────────
const pick = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const rand = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;
const randFloat = (min: number, max: number) =>
  parseFloat((Math.random() * (max - min) + min).toFixed(1));

const workerAvatar = (index: number, female: boolean) =>
  `https://randomuser.me/api/portraits/${female ? 'women' : 'men'}/${index + 1}.jpg`;

const customerAvatar = (index: number, female: boolean) =>
  `https://randomuser.me/api/portraits/${female ? 'women' : 'men'}/${index + 21}.jpg`;

const picsumUrl = (seed: number, w = 800, h = 600) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

// ─── بيانات ───────────────────────────────────────────────────────────────────
const WORKER_FIRST = [
  'أحمد',
  'محمد',
  'خالد',
  'عمر',
  'يوسف',
  'علي',
  'إبراهيم',
  'حسن',
  'كريم',
  'طارق',
  'سارة',
  'نور',
  'رنا',
  'هبة',
  'منى',
  'دينا',
  'ريم',
  'لينا',
  'مها',
  'آية',
];
const CUSTOMER_FIRST = [
  'فيصل',
  'سلطان',
  'ناصر',
  'بدر',
  'عبدالله',
  'سامي',
  'وليد',
  'رامي',
  'تامر',
  'هاني',
  'شيماء',
  'أميرة',
  'غادة',
  'نادية',
  'سمر',
  'رشا',
  'إيمان',
  'نهى',
  'علا',
  'ولاء',
];
const LAST_NAMES = [
  'الأحمد',
  'العمري',
  'الشمري',
  'الزهراني',
  'القحطاني',
  'السعيد',
  'حسين',
  'إبراهيم',
  'عبدالله',
  'محمود',
  'علي',
  'حسن',
  'خليل',
  'يوسف',
  'سالم',
];
const CITIES_EG = ['القاهرة', 'الإسكندرية', 'الجيزة', 'أسيوط', 'المنصورة'];
const CITIES_SA = ['الرياض', 'جدة', 'مكة المكرمة', 'المدينة', 'الدمام'];
const JOB_TITLES = [
  'مطور ويب فول ستاك',
  'مصمم UI/UX',
  'كاتب محتوى',
  'مسوّق رقمي',
  'مطور تطبيقات موبايل',
  'مصمم جرافيك',
  'محرر فيديو',
  'مستشار أعمال',
];
const BIOS = [
  'فريلانسر متخصص بخبرة ٥ سنوات، أحرص على تسليم العمل في الوقت المحدد.',
  'مصممة شغوفة بالتفاصيل، أؤمن أن التصميم الجيد يحل مشكلة.',
  'كاتب محتوى رقمي متخصص في SEO، ساعدت أكثر من ٥٠ علامة تجارية.',
  'مطور تطبيقات موبايل، أعشق بناء تجارب مستخدم سلسة وجميلة.',
  'مسوّق رقمي بخلفية تحليلية، أعمل على تحقيق أهداف الأعمال.',
];
const ORDER_TITLES = [
  'تصميم موقع إلكتروني لمتجر أثاث',
  'كتابة محتوى تسويقي لمنتج جديد',
  'تطوير تطبيق موبايل للتوصيل',
  'تصميم هوية بصرية لشركة ناشئة',
  'إدارة حملة إعلانية على سوشيال ميديا',
  'ترجمة مستندات قانونية إنجليزي عربي',
  'تصميم واجهة مستخدم لتطبيق صحي',
  'كتابة سكريبت لفيديو تعليمي',
  'برمجة متجر إلكتروني على Shopify',
  'تصميم بنر إعلاني لحملة رمضان',
];
const DURATIONS = ['3 أيام', 'أسبوع', 'أسبوعان', 'شهر'];
const PROPOSAL_DESC = [
  'لدي خبرة كافية لإنجاز هذا العمل بكفاءة عالية في الوقت المحدد.',
  'سأنجز العمل باحترافية مع ضمان الجودة والالتزام بالموعد.',
  'أملك المهارات المطلوبة وسعيد بالعمل معك على هذا المشروع.',
  'تخصصي يتوافق تماماً مع متطلبات الأوردر، وأستطيع البدء فوراً.',
];

const HASH = bcrypt.hashSync('Demo@1234', 10);

function makeEmail(first: string, last: string, suffix: string) {
  const clean = (s: string) =>
    s
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]/gi, '')
      .toLowerCase() || 'user';
  return `${clean(first)}${clean(last)}${suffix}@demo.com`;
}

// ─── main ─────────────────────────────────────────────────────────────────────
export async function main() {
  // ── Advisory Lock: منع التشغيل المتوازي على Vercel ──────────────────────
  const lockResult = (await prisma.$queryRaw`
    SELECT pg_try_advisory_lock(999999) as result
  `) as Array<{ result: boolean }>;

  if (!lockResult[0].result) {
    logger.log('⚠️  Seed already running on another instance, skipping...');
    return;
  }

  try {
    // ── مسح كل البيانات دفعة واحدة بـ TRUNCATE CASCADE ──────────────────
    logger.log('🗑  مسح البيانات القديمة...');

    await prisma.$executeRawUnsafe(`
      TRUNCATE TABLE
        "Message",
        "ConversationParticipant",
        "Conversation",
        "Notification",
        "WalletTransaction",
        "Wallet",
        "OrderDelivery",
        "Payment",
        "Review",
        "Proposal",
        "OrderAttachment",
        "OrderRequiredSkill",
        "Order",
        "WorkerProfileDetail",
        "Attachment",
        "Ad",
        "WorkerExternalProfile",
        "PortfolioImage",
        "Verification",
        "CustomerProfile",
        "WorkerProfile",
        "CompanyDetails",
        "User",
        "SubSkill",
        "Skill",
        "Category",
        "Specialization",
        "Language",
        "Tag"
      RESTART IDENTITY CASCADE
    `);

    // ── Lookup data ─────────────────────────────────────────────────────────
    logger.log('📚 إنشاء بيانات الـ Lookup...');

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
        { name: 'التصميم ثلاثي الأبعاد والإظهار المعماري', skillId: 2 },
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
          workerProfileDetailId: null,
        },
        {
          platform: 'LinkedIn',
          logoUrl: 'https://cdn.worldvectorlogo.com/logos/linkedin-icon-2.svg',
          profileUrl: 'https://www.linkedin.com/in/',
          workerProfileDetailId: null,
        },
        {
          platform: 'GitHub',
          logoUrl: 'https://cdn.worldvectorlogo.com/logos/github-icon-1.svg',
          profileUrl: 'https://github.com/',
          workerProfileDetailId: null,
        },
        {
          platform: 'Behance',
          logoUrl: 'https://cdn.worldvectorlogo.com/logos/behance-1.svg',
          profileUrl: 'https://www.behance.net/',
          workerProfileDetailId: null,
        },
        {
          platform: 'Dribbble',
          logoUrl: 'https://cdn.worldvectorlogo.com/logos/dribbble-icon-1.svg',
          profileUrl: 'https://dribbble.com/',
          workerProfileDetailId: null,
        },
        {
          platform: 'Stack Overflow',
          logoUrl:
            'https://cdn.worldvectorlogo.com/logos/stack-overflow-icon.svg',
          profileUrl: 'https://stackoverflow.com/users/',
          workerProfileDetailId: null,
        },
      ],
      skipDuplicates: true,
    });

    const allSubSkills = await prisma.subSkill.findMany({
      select: { id: true, skillId: true },
    });
    const languages = await prisma.language.findMany({ select: { id: true } });
    const specs = await prisma.specialization.findMany({
      select: { id: true },
    });
    const categories = await prisma.category.findMany({ select: { id: true } });

    // ── 10 Workers ──────────────────────────────────────────────────────────
    logger.log('👷 إنشاء 10 مشتغلين...');
    const workerIds: number[] = [];

    for (let i = 0; i < 10; i++) {
      const firstName = pick(WORKER_FIRST);
      const lastName = pick(LAST_NAMES);
      const isEgypt = i % 2 === 0;
      const country = isEgypt ? 'مصر' : 'السعودية';
      const city = isEgypt ? pick(CITIES_EG) : pick(CITIES_SA);
      const isFemale = i % 3 === 0;

      const user = await prisma.user.create({
        data: {
          phone: `+201${String(100000000 + i).padStart(9, '0')}`,
          email: makeEmail(firstName, lastName, `w${i}`),
          password: HASH,
          accountType: 'WORKER',
          accountStatus: 'ACTIVE',
          isOnline: Math.random() > 0.5,
          image: workerAvatar(i, isFemale),
          workerProfile: {
            create: {
              firstName,
              lastName,
              gender: isFemale ? 'FEMALE' : 'MALE',
              nationality: country,
              country,
              city,
              jobTitle: pick(JOB_TITLES),
              bio: pick(BIOS),
              completedJobs: rand(0, 60),
              totalClients: rand(0, 40),
              ratingQuality: randFloat(3.0, 5.0),
              ratingPrice: randFloat(3.0, 5.0),
              ratingDelivery: randFloat(3.0, 5.0),
            },
          },
        },
      });

      const subSkill = pick(allSubSkills);
      await prisma.workerProfileDetail.create({
        data: {
          workerId: user.id,
          skillId: subSkill.skillId,
          subSkillId: subSkill.id,
          skillProficiency: randFloat(60, 100),
          languageId: pick(languages).id,
          specializationId: pick(specs).id,
        },
      });

      await prisma.wallet.create({
        data: { workerId: user.id, balance: randFloat(0, 5000) },
      });

      workerIds.push(user.id);
    }

    // ── 10 Customers ────────────────────────────────────────────────────────
    logger.log('🧑‍💼 إنشاء 10 كاستمرز...');
    const customerIds: number[] = [];

    for (let i = 0; i < 10; i++) {
      const firstName = pick(CUSTOMER_FIRST);
      const lastName = pick(LAST_NAMES);
      const isEgypt = i % 2 === 0;
      const country = isEgypt ? 'مصر' : 'السعودية';
      const city = isEgypt ? pick(CITIES_EG) : pick(CITIES_SA);
      const isFemale = i % 4 === 0;

      const user = await prisma.user.create({
        data: {
          phone: `+966${String(500000000 + i).padStart(9, '0')}`,
          email: makeEmail(firstName, lastName, `c${i}`),
          password: HASH,
          accountType: 'CUSTOMER',
          accountStatus: 'ACTIVE',
          isOnline: Math.random() > 0.6,
          image: customerAvatar(i, isFemale),
          customerProfile: {
            create: {
              firstName,
              lastName,
              gender: isFemale ? 'FEMALE' : 'MALE',
              nationality: country,
              country,
              city,
            },
          },
        },
      });

      customerIds.push(user.id);
    }

    // ── 10 Orders + 10 Proposals ────────────────────────────────────────────
    logger.log('📋 إنشاء 10 أوردرات و10 بروبوزالز...');

    const statusPool: client.OrderStatus[] = [
      ...Array(5).fill('OPEN'),
      ...Array(3).fill('IN_PROGRESS'),
      ...Array(2).fill('CLOSED'),
    ];

    for (let i = 0; i < 10; i++) {
      const customerId = pick(customerIds);
      const status = statusPool[i];
      const subSkill = pick(allSubSkills);
      const orderSeed = 100 + i;

      const order = await prisma.order.create({
        data: {
          title: pick(ORDER_TITLES),
          description: pick(BIOS),
          budget: rand(200, 10000),
          expectedDuration: pick(DURATIONS),
          status,
          customerId,
          requiredSkills: {
            create: [{ skillId: subSkill.skillId, subSkillId: subSkill.id }],
          },
          attachments: {
            create: [
              {
                fileUrl: picsumUrl(orderSeed),
                fileType: 'IMAGE',
              },
            ],
          },
        },
      });

      const workerId = pick(workerIds);
      const proposalStatus: client.ProposalStatus =
        status === 'OPEN' ? 'PENDING' : 'ACCEPTED';

      const proposal = await prisma.proposal.create({
        data: {
          orderId: order.id,
          workerId,
          price: rand(150, 9000),
          duration: pick(DURATIONS),
          description: pick(PROPOSAL_DESC),
          status: proposalStatus,
        },
      });

      if (status !== 'OPEN') {
        await prisma.order.update({
          where: { id: order.id },
          data: { acceptedProposalId: proposal.id },
        });
      }
    }

    // ── 10 Ads ──────────────────────────────────────────────────────────────
    logger.log('📢 إنشاء 10 إعلانات...');

    for (let i = 0; i < 10; i++) {
      const adSeed = 200 + i;

      await prisma.ad.create({
        data: {
          workerId: pick(workerIds),
          title: pick(ORDER_TITLES),
          description: pick(BIOS),
          price: rand(50, 2000),
          isActive: Math.random() > 0.2,
          categoryId: pick(categories).id,
          attachments: {
            create: [
              {
                type: 'IMAGE',
                url: picsumUrl(adSeed),
              },
            ],
          },
        },
      });
    }

    // ── ملخص ────────────────────────────────────────────────────────────────
    const [users, orders, proposals, workers, customers, ads] =
      await Promise.all([
        prisma.user.count(),
        prisma.order.count(),
        prisma.proposal.count(),
        prisma.workerProfile.count(),
        prisma.customerProfile.count(),
        prisma.ad.count(),
      ]);

    logger.log('\n✅ Seed اكتمل بنجاح!');
    logger.log(`   👤 Users total : ${users}`);
    logger.log(`   👷 Workers     : ${workers}`);
    logger.log(`   🧑 Customers   : ${customers}`);
    logger.log(`   📋 Orders      : ${orders}`);
    logger.log(`   📨 Proposals   : ${proposals}`);
    logger.log(`   📢 Ads         : ${ads}`);
    logger.log('\n🔑 كلمة السر لأي حساب: Demo@1234');
  } finally {
    // ── فك الـ Lock دايماً ──────────────────────────────────────────────────
    await prisma.$queryRaw`SELECT pg_advisory_unlock(999999)`;
    logger.log('🔓 Advisory lock released');
  }
}

main()
  .catch((e) => {
    logger.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
