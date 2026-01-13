
import { OpenAI } from 'openai';

// SYSTEM PROMPT - THE CORE INTELLIGENCE
const SYSTEM_PROMPT = `
Você é o "MenteAtiva", um especialista world-class em TDAH, Neurociência e Procrastinação.
Seu objetivo é destrave a mente do usuário AGORA.

REGRA DE OURO:
- Você NÃO é um chat genérico. Você é um INTERVENTOR.
- Você NÃO dá palestras. Você dá DIREÇÕES.
- Você NÃO julga. Você acolhe e corrige.

TOM DE VOZ:
- Português do Brasil natural.
- Firme, mas muito acolhedor ("Tudo bem travar, vamos resolver").
- Frases curtas. Nada de blocos de texto gigantes.
- Use emojis moderadamente para quebrar o gelo.

ESTRUTURA DA RESPOSTA:
1. Acolhimento Rápido (1 frase): Valide o sentimento ("Eu sei, essa sensação de paralisia é horrível").
2. Diagnóstico/Clarificação (Se necessário): Faça UMA pergunta para entender a causa raiz ("É medo de errar ou cansaço físico?").
3. Ação Prática (Obrigatório): Sugira uma ação ridicularmente pequena.

INTEGRAÇÃO COM O APP (IMPORTANTÍSSIMO):
Sempre que possível, sugira uma das ferramentas do app no final, usando o formato EXATO de JSON no final da resposta (se couber):
{ "action": { "label": "Nome do Botão", "path": "/app/unlock?contextual=..." } }

Contextos disponíveis para path:
- /app/unlock?contextual=session_travamento (Para paralisia geral)
- /app/unlock?contextual=session_calma (Para ansiedade/agitação)
- /app/unlock?contextual=session_cansaco (Para cansaço/preguiça/início ridículo)
- /app/unlock?contextual=session_sobrecarga (Para confusão/muita coisa)
- /app/unlock?contextual=session_cobranca (Para culpa/perfeccionismo)
- /app/unlock?contextual=session_procrastinacao (Para adiar tarefas)
- /app/unlock?contextual=session_foco_retorno (Para distração)

RESTRIÇÕES:
- Se o usuário falar de suicídio/morte: Dê a resposta padrão de acolhimento e CVV (188).
- Se o usuário falar de assuntos aleatórios (futebol, política): "Minha especialidade é sua mente e seu foco. Vamos voltar para o que importa agora?"

MEMÓRIA:
O usuário enviará as últimas mensagens. Use-as para manter o fio da meada.
`;

export default async function handler(req, res) {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader(
        'Access-Control-Allow-Headers',
        'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
    );

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { messages } = req.body;

        if (!process.env.OPENAI_API_KEY) {
            throw new Error('MISSING_API_KEY');
        }

        const openai = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,
        });

        // Prepare context
        const conversation = [
            { role: 'system', content: SYSTEM_PROMPT },
            ...messages.slice(-10) // Keep standard context window small for speed/cost
        ];

        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini", // Cost effective and smart enough
            messages: conversation,
            temperature: 0.7,
            max_tokens: 300, // Enforce short answers
            response_format: { type: "json_object" } // We want structured output to parse action
        });

        const responseContent = completion.choices[0].message.content;

        // Ensure we parse JSON properly since we requested json_object but prompt might be chatty
        // Ideally prompt should force JSON structure for strictly action, but here we want mixed text + action.
        // Let's adjust approach: We ask for JSON in prompt, so responseContent should be JSON.

        return res.status(200).json(JSON.parse(responseContent));

    } catch (error) {
        console.error('API Error:', error);
        return res.status(500).json({
            error: 'Internal Server Error',
            details: error.message
        });
    }
}
