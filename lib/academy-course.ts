import type { SiteContent } from './site-content';

const blocks = [
  {
    "title": "Base do mercado financeiro",
    "track": "Base do mercado financeiro",
    "description": "Teoria com animações e narração por IA para quem está começando.",
    "lessons": [
      {
        "id": "v1-base-o-que-e-o-mercado-financeiro",
        "title": "O que é o mercado financeiro?"
      },
      {
        "id": "v1-base-entendendo-os-candles",
        "title": "Entendendo os candles"
      },
      {
        "id": "v1-base-timeframes",
        "title": "Timeframes"
      },
      {
        "id": "v1-base-tendencias-e-estrutura-de-mercado",
        "title": "Tendências e estrutura de mercado"
      },
      {
        "id": "v1-base-suporte-e-resistencia",
        "title": "Suporte e resistência"
      },
      {
        "id": "v1-base-como-o-preco-se-movimenta",
        "title": "Como o preço se movimenta"
      },
      {
        "id": "v1-base-fundamentos-de-gerenciamento-de-risco",
        "title": "Fundamentos de gerenciamento de risco"
      }
    ]
  },
  {
    "title": "Fundamentos do Método dos Quadrantes",
    "track": "Continuação",
    "description": "Construção e leitura do método no gráfico com Fael.",
    "lessons": [
      {
        "id": "v1-fundamentos-construcao-dos-quadrantes",
        "title": "Construção dos Quadrantes"
      },
      {
        "id": "v1-fundamentos-niveis-clonagem-e-projecoes",
        "title": "Níveis, clonagem e projeções"
      },
      {
        "id": "v1-fundamentos-zonas-de-impacto-e-multiplos-timeframes",
        "title": "Zonas de Impacto e múltiplos timeframes"
      }
    ]
  },
  {
    "title": "Estratégia de Continuação",
    "track": "Continuação",
    "description": "Identificar e executar oportunidades a favor da tendência principal, no gráfico com Fael.",
    "lessons": [
      {
        "id": "v1-continuacao-entendendo-a-continuacao",
        "title": "Entendendo a Continuação"
      },
      {
        "id": "v1-continuacao-rompimentos-e-projecoes",
        "title": "Rompimentos e Projeções"
      },
      {
        "id": "v1-continuacao-continuacao-modelo-a",
        "title": "Continuação — Modelo A"
      },
      {
        "id": "v1-continuacao-continuacao-modelo-b",
        "title": "Continuação — Modelo B"
      },
      {
        "id": "v1-continuacao-execucao-e-gerenciamento",
        "title": "Execução e Gerenciamento"
      },
      {
        "id": "v1-continuacao-continuacao-na-pratica",
        "title": "Continuação na Prática"
      }
    ]
  },
  {
    "title": "Correção",
    "track": "Correção",
    "description": "Identificar movimentos corretivos contra a tendência principal, no gráfico com Fael.",
    "lessons": [
      {
        "id": "v1-correcao-entendendo-a-correcao",
        "title": "Entendendo a Correção"
      },
      {
        "id": "v1-correcao-mapeando-a-correcao",
        "title": "Mapeando a Correção"
      },
      {
        "id": "v1-correcao-identificando-a-perda-de-forca",
        "title": "Identificando a Perda de Força"
      },
      {
        "id": "v1-correcao-confirmando-a-entrada",
        "title": "Confirmando a Entrada"
      },
      {
        "id": "v1-correcao-gerenciando-a-correcao",
        "title": "Gerenciando a Correção"
      },
      {
        "id": "v1-correcao-correcao-na-pratica",
        "title": "Correção na Prática"
      }
    ]
  },
  {
    "title": "Reversão",
    "track": "Reversão",
    "description": "Identificar mudanças estruturais e oportunidades em uma nova tendência, no gráfico com Fael.",
    "lessons": [
      {
        "id": "v1-reversao-entendendo-a-reversao",
        "title": "Entendendo a Reversão"
      },
      {
        "id": "v1-reversao-acumulacao-e-distribuicao",
        "title": "Acumulação e Distribuição"
      },
      {
        "id": "v1-reversao-confirmacao-da-reversao",
        "title": "Confirmação da Reversão"
      },
      {
        "id": "v1-reversao-construindo-o-novo-quadrante",
        "title": "Construindo o Novo Quadrante"
      },
      {
        "id": "v1-reversao-execucao-e-gerenciamento",
        "title": "Execução e Gerenciamento"
      },
      {
        "id": "v1-reversao-reversao-na-pratica",
        "title": "Reversão na Prática"
      }
    ]
  }
] as const;

export const academyCourse: SiteContent['course'] = {
 title: 'Academia dos Quadrantes', status: 'V1.0', description: '', about: '',
 modules: blocks.map(block => ({...block, lessons: block.lessons.map(lesson => ({...lesson, description: '', videoUrl: '', materialUrl: ''}))})),
};
