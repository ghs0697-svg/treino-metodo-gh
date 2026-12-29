// ════════════════════════════════════════════════════════════════════════
//  MAPA GLOBAL DE SUBSTITUTOS DE EXERCÍCIO — Método GH
//  Preenchido manualmente pelo GH. Vale pra TODO protocolo (Entregas,
//  Reajustes, Ajustes diários, ou montagem manual sua/do funcionário),
//  porque o app casa pelo NOME do exercício na hora de renderizar.
//
//  COMO PREENCHER (no bloco GRUPOS_SUBSTITUTOS abaixo):
//   - UMA LINHA por GRUPO. Os exercícios da mesma linha se substituem ENTRE
//     SI (mão dupla: vale pra grupos de 2, 3, 4 ou mais).
//   - separe os nomes por " / ".
//   - SEM aspas, SEM vírgula, SEM dois-pontos — é só escrever os nomes.
//     (não tem como quebrar o arquivo escrevendo errado o texto.)
//   - copie os nomes EXATOS da LISTA DE REFERÊNCIA no fim deste arquivo.
//   - nome digitado errado, ou exercício sem vídeo, o app IGNORA (não mostra
//     a opção) — não quebra nada, só não aparece.
//   - exercício SEM grupo aqui = sem botão de troca (os "não-substituíveis"
//     ficam de fora naturalmente — é só não listar).
//   - se o exercício prescrito E um do grupo caírem no MESMO dia, o app não
//     oferece o que já está no dia (não duplica) — você não se preocupa.
//   - carga/séries: cada exercício (original E cada substituto) tem o SEU
//     registro de peso+reps, guardado separado. Trocar nunca apaga nem
//     mistura: voltar pro original traz os números dele intactos.
//
//  ⚠ um exercício só pode estar em UM grupo. Se aparecer em dois, o app usa
//    o primeiro e ignora no segundo.
// ════════════════════════════════════════════════════════════════════════
const GRUPOS_SUBSTITUTOS = `
Agachamento Hack / Agachamento Smith / Agachamento Livre
Leg Press 45º / Leg Press 45º Unilateral / Afundo no Chão / Afundo Smith / Afundo Smith com Step
Mesa Flexora / Flexora Unilateral em Pé / Mesa Flexora Livre com Halter
Levantamento Terra / Levantamento Terra na Máquina
Stiff / Stiff na Máquina / Stiff no Hiperextensor / Stiff com Halteres
Agachamento Sumo Smith / Terra Sumô
Meio Terra / Hiperextensão de Lombar / Hiperextensor de Lombar na Máquina com Carga
Elevação Pélvica 2D ou Livre / Elevação Pélvica na Máquina
Extensão de Glúteo na Máquina / Extensão de Glúteo na Polia / Extensão de Glúteo com Caneleira
Supino Declinado / Supino Declinado na Máquina / Supino Declinado com Halteres
Crucifixo Inclinado / Crucifixo Inclinado no Cross / Crossover Polia Média
Puxada Alta Pronada / Puxada Alta na Máquina Articulada
Remada Curvada Pronada / Remada Curvada Sentado / Remada Curvada na Máquina Guiada / Remada Pronada na Máquina
Remada Neutra no Cross / Remada Baixa com Triângulo
Remada Unilateral na Máquina / Serrote com Halter / Serrote Pêndulo com Halter
Desenvolvimento com Halteres / Desenvolvimento na Máquina / Desenvolvimento na Máquina Inclinado
Elevação Lateral / Elevação Lateral na Máquina / Elevação Lateral no Cross / Elevação Lateral Sentado / Elevação Lateral no Banco Inclinado / Elevação Lateral na Máquina Sentado / Elevação Lateral Unilateral com Halter
Elevação Frontal com Anilha / Elevação Frontal com Halteres em Isometria / Elevação Frontal Neutra com Halteres / Elevação Frontal no Cross / Elevação Frontal Corda no Cross
Rosca Concentrada com Halter / Rosca Unilateral no Cross / Rosca Scott Unilateral
Rosca Direta Alternada / Rosca Direta com Halteres / Rosca Scott Fechada
Rosca Direta com Barra W / Rosca Direta no Cross
Tríceps Pulley com Barra / Tríceps Pulley com Corda / Tríceps Pulley na Máquina / Tríceps Pulley Unilateral
Tríceps Testa em Pé / Tríceps Testa no Banco Inclinado
Abdominal Elevação de Pernas com Halter ou Caneleira / Abdominal Elevação de Pernas na Paralela / Abdominal na Barra Fixa
Abdominal na Máquina / Abdominal na Remada Baixa ou Cross / Abdominal no Banco Declinado
# Curadoria GH 30/07/2026 (checklist das trocas — uso real dos alunos)
Cadeira Flexora / Flexor Nórdico na Máquina
# Vídeos novos gravados pelo GH 13/08/2026 (itens 1 e 2 da lista de gravação)
Voador / Crucifixo Reto
Crossover / Crucifixo Declinado
Cadeira Abdutora / Cadeira Abdutora 45° em Pé / Abdução no Cross / Abdução Deitada com Mini Band
Panturrilha em Pé / Panturrilha no Leg 45º
Rosca Martelo com Halteres / Rosca Martelo no Cross
Tríceps Supinado / Tríceps na Paralela
# Curadoria GH 31/08/2026: os 11 vídeos novos, com a transitividade que ele autorizou
# ("se serve pra um serve pros outros"). Os grupos antigos que tinham exercício em comum
# foram ABSORVIDOS aqui em vez de duplicados: crucifixo inverso, face pull, pulldown,
# búlgaro/coice, supino inclinado e supino reto.
Tríceps Francês com Halter / Tríceps Francês no Cross
Puxada Alta Supinada na Máquina / Puxada Alta Supinada / Puxada Alta Unilateral Supinada
Remada Cavalinho Aberta / Crucifixo Inverso com Halteres / Crucifixo Inverso no Cross / Crucifixo Inverso no Voador / Face Pull / Facepull com Corda no Cross / Remada Alta na Polia
Pullover na Máquina / Pullover com Halter / Pulldown / Pulldown na Máquina
Rosca Spider / Rosca Direta na Puxada Alta
Step Up / Step Up no Cross / Búlgaro / Búlgaro na Máquina / Coice na Máquina / Coice com Caneleira / Coice no Cross com Polia Alta
Rosca Bayesian / Rosca Direta com Halter no Banco Inclinado
Supino Inclinado / Supino Inclinado na Máquina / Supino Inclinado com Halteres
Supino Reto / Supino Reto na Máquina / Supino Reto na Máquina Sentado / Supino Reto com Halteres
Extensão de Punho com Barra / Extensão de Punho no Cross
`;

// ════════════════════════════════════════════════════════════════════════
//  TROCAS SÓ DE IDA (GH 15/11/2026)
//  Linha no formato:  Exercício A / Exercício B > Exercício C / Exercício D
//  Quem está ANTES do ">" pode trocar pelos que estão DEPOIS. O contrário
//  não vale: C e D não ganham A nem B como opção.
//  Serve pra exercício prescrito por lesão: ele só pode virar o que é seguro.
//  Soma com o grupo de mão dupla de cima (não precisa repetir lá).
//
//  Elevação Frontal Supinada (bursite, epicondilite, lesão no supraespinhal):
//  só vira Anilha ou Cross, nunca halter. As outras frontais podem virar supinada.
// ════════════════════════════════════════════════════════════════════════
const TROCAS_SO_DE_IDA = `
Elevação Frontal Supinada > Elevação Frontal com Anilha / Elevação Frontal no Cross
Elevação Frontal com Anilha / Elevação Frontal com Halteres em Isometria / Elevação Frontal Neutra com Halteres / Elevação Frontal no Cross / Elevação Frontal Corda no Cross > Elevação Frontal Supinada
Elevação Lateral Parcial no Cross > Elevação Lateral Unilateral com Halter
`;

// ════════════════════════════════════════════════════════════════════════
//  MÁQUINA LEVE, PÕE ELÁSTICO (GH 28/12/2026)
//  Linha no formato:  Nome do vídeo = link > Exercício A / Exercício B
//  NÃO é troca: quem está depois do ">" ganha, na janela de trocar, no menu e
//  no vídeo, a sugestão "Máquina ficou leve? Põe elástico", que abre o vídeo.
//  O exercício e a carga do aluno continuam os mesmos.
// ════════════════════════════════════════════════════════════════════════
const ELASTICOS = `
Supino na Máquina com Elástico = https://youtu.be/vVwZ6Y-K1Fg > Supino Reto na Máquina / Supino Reto na Máquina Sentado / Supino Inclinado na Máquina / Supino Declinado na Máquina
Puxada Alta na Máquina Articulada com Elástico = https://youtu.be/mn5IDPSes0U > Puxada Alta na Máquina Articulada / Puxada Alta Supinada na Máquina
Desenvolvimento na Máquina com Elástico = https://youtu.be/rVCKd5pFl9g > Desenvolvimento na Máquina / Desenvolvimento na Máquina Inclinado
Tríceps Pulley com Elástico = https://youtu.be/Mw6T3GhiW4w > Tríceps Pulley com Barra / Tríceps Pulley com Corda / Tríceps Pulley Unilateral
Rosca Direta no Cross com Elástico = https://youtu.be/xTpQhH0-Z_s > Rosca Direta no Cross / Rosca Unilateral no Cross / Rosca Martelo no Cross
Agachamento Hack com Elástico = https://youtu.be/GJ1KWVgFGBU > Agachamento Hack
Leg Press 45º com Elástico = https://youtu.be/nst2Nb6iHrE > Leg Press 45º / Leg Press 45º Unilateral
Voador com Elástico = https://youtu.be/qOUyWxNhPf8 > Voador
Puxada Alta com Elástico = https://youtu.be/yyPYvSnt7O0 > Puxada Alta Pronada / Puxada Alta Supinada / Puxada Alta com Triângulo / Puxada Alta Unilateral Supinada
Leg Horizontal com Elástico = https://youtu.be/4Og3L-GyZmw > Leg Horizontal
Mesa Flexora com Elástico = https://youtu.be/UDKv3vQPbD0 > Mesa Flexora
Cadeira Flexora com Elástico = https://youtu.be/MNCEEIRIgGQ > Cadeira Flexora
Cadeira Extensora com Elástico = https://youtu.be/cOauJtNbi_Q > Cadeira Extensora
`;

// ════════════════════════════════════════════════════════════════════════
//  LISTA DE REFERÊNCIA — os 154 exercícios do banco oficial (com vídeo).
//  Copie os nomes DAQUI pra não errar. (Só pra consulta; não mexe em nada.)
// ════════════════════════════════════════════════════════════════════════
/*
PERNA / QUADRÍCEPS
  Afundo no Chão
  Afundo Smith
  Afundo Smith com Step
  Agachamento Hack
  Agachamento Livre
  Agachamento Smith
  Agachamento Sumo Smith
  Búlgaro
  Búlgaro na Máquina
  Cadeira Extensora
  Leg Horizontal
  Leg Press 45º
  Leg Press 45º Unilateral
  Panturrilha no Leg 45º

POSTERIOR / TERRA
  Cadeira Flexora
  Flexor Nórdico na Máquina
  Flexora Unilateral em Pé
  Levantamento Terra
  Levantamento Terra Hexagonal
  Levantamento Terra na Máquina
  Meio Terra
  Mesa Flexora
  Mesa Flexora Livre com Halter
  Stiff
  Stiff na Máquina
  Stiff no Hiperextensor
  Terra Sumô

GLÚTEO
  Abdução Deitada com Mini Band
  Abdução em Pé na Máquina
  Abdução em Quatro Apoios com Mini Band
  Abdução Lateral na Máquina
  Abdução no Cross
  Cadeira Abdutora
  Cadeira Abdutora em Pé
  Cadeira Adutora
  Coice com Caneleira
  Coice na Máquina
  Coice no Cross com Polia Alta
  Elevação Pélvica 2D ou Livre
  Elevação Pélvica na Máquina
  Extensão de Glúteo com Caneleira
  Extensão de Glúteo na Máquina
  Extensão de Glúteo na Polia
  Glúteo no Hiperextensor de Lombar
  Ostra com Mini Band
  Sapinho na Máquina

PANTURRILHA
  Panturrilha em Pé
  Panturrilha Sentado
  Panturrilha no Leg 45º

PEITO
  Crossover
  Crossover Polia Média
  Crucifixo Declinado
  Crucifixo Inclinado
  Crucifixo Inclinado no Cross
  Crucifixo Reto
  Supino Declinado
  Supino Declinado com Halteres
  Supino Declinado na Máquina
  Supino Inclinado com Halteres
  Supino Inclinado na Máquina
  Supino Reto com Halteres
  Supino Reto na Máquina
  Supino Reto na Máquina Sentado
  Voador

COSTAS
  Barra Fixa
  Pulldown
  Pulldown na Máquina
  Puxada Alta com Triângulo
  Puxada Alta na Máquina Articulada
  Puxada Alta Pronada
  Puxada Alta Supinada
  Puxada Alta Unilateral Supinada
  Remada Alta na Polia
  Remada Baixa Aberta
  Remada Baixa com Triângulo
  Remada Baixa Drop Set Mecânico com Triângulo
  Remada Baixa Supinada na Máquina
  Remada Curvada na Máquina Guiada
  Remada Curvada Pronada
  Remada Curvada Sentado
  Remada Neutra no Cross
  Remada Pronada na Máquina
  Remada Unilateral na Máquina
  Serrote com Halter
  Serrote Pêndulo com Halter

OMBRO
  Crucifixo Inverso com Halteres
  Crucifixo Inverso no Cross
  Crucifixo Inverso no Voador
  Desenvolvimento com Halteres
  Desenvolvimento na Máquina
  Desenvolvimento na Máquina Inclinado
  Elevação Frontal com Anilha
  Elevação Frontal com Halteres em Isometria
  Elevação Frontal Neutra com Halteres
  Elevação Frontal no Cross
  Elevação Frontal Supinada
  Elevação Lateral
  Elevação Lateral na Máquina
  Elevação Lateral na Máquina Sentado
  Elevação Lateral no Banco Inclinado
  Elevação Lateral no Cross
  Elevação Lateral Parcial no Cross
  Elevação Lateral Sentado
  Elevação Lateral Unilateral com Halter
  Face Pull
  Facepull com Corda no Cross

BÍCEPS
  Rosca Concentrada com Halter
  Rosca Direta Alternada
  Rosca Direta com Barra W
  Rosca Direta com Halter no Banco Inclinado
  Rosca Direta com Halteres
  Rosca Direta na Puxada Alta
  Rosca Direta no Cross
  Rosca Martelo com Halteres
  Rosca Martelo no Cross
  Rosca Scott Fechada
  Rosca Scott Unilateral
  Rosca Unilateral no Cross

TRÍCEPS
  Tríceps Francês no Cross
  Tríceps na Paralela
  Tríceps Pulley com Barra
  Tríceps Pulley com Corda
  Tríceps Pulley na Máquina
  Tríceps Pulley Unilateral
  Tríceps Supinado
  Tríceps Testa em Pé
  Tríceps Testa no Banco Inclinado

ANTEBRAÇO
  Extensão de Punho com Barra
  Extensão de Punho no Cross
  Flexão de Punho com Barra

ABDÔMEN / CORE / LOMBAR
  Abdominal Arnold
  Abdominal Elevação de Pernas com Halter ou Caneleira
  Abdominal Elevação de Pernas na Paralela
  Abdominal Elevação de Pernas no Banco Declinado
  Abdominal na Barra Fixa
  Abdominal na Máquina
  Abdominal na Remada Baixa ou Cross
  Abdominal no Banco Declinado
  Abdominal no Chão
  Hiperextensão de Lombar
  Hiperextensor de Lombar na Máquina com Carga
  Prancha com Retroversão
  Prancha Paravertebrais
  Superman – Fortalecimento Paravertebrais e Glúteo

AQUECIMENTO / ALONGAMENTO / MOBILIDADE
  Alongamento Adutores
  Alongamento Escápulas e Ombro
  Alongamento Glúteo
  Alongamento Peitoral Menor
  Alongamento Posterior
  Alongamento Quadril – Retroversão
  Alongamento Tornozelo e Iliopsoas
  Aquecimento Manguito
  Descompressão Escápulas
  Descompressão Lombar
  Mobilidade de Tornozelo
*/
