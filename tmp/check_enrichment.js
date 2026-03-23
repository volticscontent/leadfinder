const prisma = require('../src/lib/prisma');

async function check3P() {
    const biz = await prisma.business.findFirst({
        where: { name: { contains: '3P Publicidade', mode: 'insensitive' } },
        include: { report: true }
    });

    if (biz) {
        console.log('--- RESULTADO DO ENRIQUECIMENTO ---');
        console.log('Nome:', biz.name);
        console.log('Tem Site (Google):', biz.hasWebsite);
        console.log('URL Site:', biz.websiteUrl);
        if (biz.report) {
            console.log('Instagram URL:', biz.report.instagramUrl);
            console.log('Instagram Bio:', biz.report.instagramBio);
        }
        console.log('------------------------------------');
    } else {
        console.log('Empresa 3P Publicidade não encontrada no banco.');
    }
    await prisma.$disconnect();
}

check3P();
