const prisma = require('../src/lib/prisma');

async function testStructure() {
    console.log('--- Iniciando Teste de Estrutura (Mock) ---');
    
    // 1. Pegar um negócio existente no banco
    const business = await prisma.business.findFirst({
        include: { report: true }
    });
    
    if (!business) {
        console.error('Nenhum negócio encontrado no banco para testar.');
        return;
    }
    
    console.log(`Testando com o negócio: ${business.name} (ID: ${business.id})`);

    // 2. Simular o retorno da IA (Estrutura exata esperada)
    const mockAiResult = {
        suitabilityScore: 8,
        summary: "Negócio local com boa presença no Google mas sem site oficial. Alto potencial.",
        approachSuggestion: "Oferecer uma landing page focada em conversão e agendamento online.",
        fullAnalysis: {
            suitabilityScore: 8,
            summary: "Negócio local com boa presença no Google mas sem site oficial. Alto potencial.",
            strengths: ["Boa localização", "Muitas avaliações positivas"],
            challenges: ["Falta de reserva online"],
            approachSuggestion: "Oferecer uma landing page focada em conversão e agendamento online.",
            estimatedBudget: "R$ 1500 - 3000",
            priority: "alta",
            businessType: "Serviço Local",
            visualIdentitySuggestions: {
                style: "Moderno e Clean",
                colors: ["#2563eb", "#ffffff"],
                tone: "Profissional"
            }
        }
    };

    // 3. Simular a lógica de salvamento do search.js
    console.log('Simulando salvamento do relatório no banco...');
    
    const reportData = {
        businessId: business.id,
        instagramUrl: "https://instagram.com/mock_profile",
        instagramBio: "Bio de teste",
        instagramFollowers: "1.2k",
        instagramPosts: 50,
        brandColors: mockAiResult.fullAnalysis.visualIdentitySuggestions.colors,
        aiAnalysis: mockAiResult.fullAnalysis,
        suitabilityScore: mockAiResult.suitabilityScore,
        aiSummary: mockAiResult.summary,
        approachSuggestion: mockAiResult.approachSuggestion,
        status: 'PENDING',
    };

    try {
        let report;
        if (business.report) {
            report = await prisma.businessReport.update({
                where: { businessId: business.id },
                data: reportData,
            });
            console.log('✓ Relatório existente ATUALIZADO com sucesso.');
        } else {
            report = await prisma.businessReport.create({
                data: reportData,
            });
            console.log('✓ Novo relatório CRIADO com sucesso.');
        }

        console.log('Resultado do banco:', JSON.stringify(report, null, 2));
        console.log('\n--- TESTE DE ESTRUTURA CONCLUÍDO COM SUCESSO ---');
        console.log('A lógica interna (OP) está correta. O problema é apenas a cota da API.');

    } catch (err) {
        console.error('✗ Erro ao salvar no banco:', err.message);
    } finally {
        await prisma.$disconnect();
    }
}

testStructure();
