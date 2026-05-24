const { PrismaClient } = require('@prisma/client');

async function testPrisma(url, name) {
  process.env.DATABASE_URL = url;
  const prisma = new PrismaClient({
    datasources: {
      db: {
        url: url
      }
    }
  });

  try {
    await prisma.$connect();
    await prisma.$disconnect();
    return true;
  } catch (err) {
    if (!err.message.includes('tenant/user') && !err.message.includes('Can\'t reach database')) {
      console.log(`Potential Match on ${name} but failed with:`, err.message);
    }
    try {
      await prisma.$disconnect();
    } catch {}
    return false;
  }
}

async function scan() {
  const ref = "rrmopjbvwqbzzgfedjoa";
  const pass = "Aaryan%40142003";
  const region = "ap-northeast-2";
  
  console.log(`Scanning poolers for region ${region} and tenant ${ref}...`);

  for (let i = 0; i <= 15; i++) {
    const host = `aws-${i}-${region}.pooler.supabase.com`;
    const url = `postgresql://postgres.${ref}:${pass}@${host}:6543/postgres?pgconfigure=-c%20search_path%3Dpublic`;
    
    console.log(`Checking aws-${i}...`);
    const ok = await testPrisma(url, `aws-${i}`);
    if (ok) {
      console.log(`\n🎉 FOUND IT! The correct connection URL is:`);
      console.log(url);
      process.exit(0);
    }
  }

  console.log("\n❌ Could not find a working connection pooler in aws-0 to aws-15.");
  process.exit(1);
}

scan();
