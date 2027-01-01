import type {SiteContent} from '@/lib/site-content';
type CalendarEntry=Pick<SiteContent['macro']['events'][number],'id'|'at'|'date'|'title'|'currency'|'impact'|'source'>;
export const verifiedEvents:CalendarEntry[]=[
  {
    "id": "bce-space-20261125",
    "date": "2026-11-25",
    "at": "2026-11-25T10:00:00Z",
    "title": "Hábitos de pagamento na zona do euro (SPACE)",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "BCE",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "bce-dwa-20261125",
    "date": "2026-11-25",
    "at": "2026-11-25T10:00:00Z",
    "title": "Distribuição da riqueza das famílias na zona do euro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "BCE",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "bea-gdp-20261125",
    "date": "2026-11-25",
    "at": "2026-11-25T13:30:00Z",
    "title": "PIB dos EUA · 2ª estimativa do 3º trimestre e lucros empresariais",
    "currency": "USD",
    "impact": "Alto",
    "source": {
      "label": "BEA",
      "url": "https://www.bea.gov/news/schedule"
    }
  },
  {
    "id": "bea-pce-20261125",
    "date": "2026-11-25",
    "at": "2026-11-25T13:30:00Z",
    "title": "Renda, gastos pessoais e inflação PCE · outubro",
    "currency": "USD",
    "impact": "Alto",
    "source": {
      "label": "BEA",
      "url": "https://www.bea.gov/news/schedule"
    }
  },
  {
    "id": "census-durables-20261125",
    "date": "2026-11-25",
    "at": "2026-11-25T13:30:00Z",
    "title": "Pedidos de bens duráveis · prévia de outubro",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "U.S. Census Bureau",
      "url": "https://www.census.gov/economic-indicators/calendar-listview-2026.html"
    }
  },
  {
    "id": "dol-claims-20261125",
    "date": "2026-11-25",
    "at": "2026-11-25T13:30:00Z",
    "title": "Pedidos semanais de seguro-desemprego",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Departamento do Trabalho dos EUA",
      "url": "https://oui.doleta.gov/unemploy/archive.asp"
    }
  },
  {
    "id": "census-homes-20261125",
    "date": "2026-11-25",
    "at": "2026-11-25T15:00:00Z",
    "title": "Vendas de casas novas · outubro",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "U.S. Census Bureau",
      "url": "https://www.census.gov/economic-indicators/calendar-listview-2026.html"
    }
  },
  {
    "id": "fed-beige-20261125",
    "date": "2026-11-25",
    "at": "2026-11-25T19:00:00Z",
    "title": "Livro Bege do Federal Reserve",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-november.htm"
    }
  },
  {
    "id": "nim-confianca-20261126",
    "date": "2026-11-26",
    "at": "2026-11-26T07:00:00Z",
    "title": "Confiança do consumidor na Alemanha (GfK/NIM)",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Nürnberg Institut für Marktentscheidungen (NIM)",
      "url": "https://www.nim.org/en/consumer-climate"
    }
  },
  {
    "id": "bce-moeda-20261126",
    "date": "2026-11-26",
    "at": "2026-11-26T09:00:00Z",
    "title": "Evolução da moeda e do crédito na zona do euro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "bce-lagarde-cupula-20261126",
    "date": "2026-11-26",
    "at": "2026-11-26T09:00:00Z",
    "title": "Participação de Christine Lagarde na Cúpula do Euro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "bce-ata-20261126",
    "date": "2026-11-26",
    "at": "2026-11-26T12:30:00Z",
    "title": "Ata da reunião de política monetária do BCE de 28–29 de outubro",
    "currency": "EUR",
    "impact": "Alto",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "fr-ipc-20261127",
    "date": "2026-11-27",
    "at": "2026-11-27T07:45:00Z",
    "title": "Inflação ao consumidor na França · prévia de novembro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Insee",
      "url": "https://www.insee.fr/en/statistiques/9107975"
    }
  },
  {
    "id": "fr-pib-20261127",
    "date": "2026-11-27",
    "at": "2026-11-27T07:45:00Z",
    "title": "PIB da França · dados detalhados do 3º trimestre",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Insee",
      "url": "https://www.insee.fr/en/statistiques/9040046"
    }
  },
  {
    "id": "fr-consumo-20261127",
    "date": "2026-11-27",
    "at": "2026-11-27T07:45:00Z",
    "title": "Consumo de bens das famílias na França · outubro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Insee",
      "url": "https://www.insee.fr/en/statistiques/9112025"
    }
  },
  {
    "id": "fr-emprego-20261127",
    "date": "2026-11-27",
    "at": "2026-11-27T07:45:00Z",
    "title": "Emprego na França · dados detalhados do 3º trimestre",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Insee",
      "url": "https://www.insee.fr/en/statistiques/8999412"
    }
  },
  {
    "id": "es-ipc-20261127",
    "date": "2026-11-27",
    "at": "2026-11-27T08:00:00Z",
    "title": "Inflação ao consumidor na Espanha · prévia de novembro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "INE",
      "url": "https://ine.es/daco/daco41/calen_semanal.pdf"
    }
  },
  {
    "id": "es-varejo-20261127",
    "date": "2026-11-27",
    "at": "2026-11-27T08:00:00Z",
    "title": "Vendas no varejo da Espanha · outubro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "INE",
      "url": "https://ine.es/daco/daco41/calen_semanal.pdf"
    }
  },
  {
    "id": "bce-ces-20261127",
    "date": "2026-11-27",
    "at": "2026-11-27T09:00:00Z",
    "title": "Expectativas dos consumidores na zona do euro · outubro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "BCE",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "fed-cp-20261127",
    "date": "2026-11-27",
    "at": "2026-11-27T18:00:00Z",
    "title": "Juros dos títulos de curto prazo de empresas nos EUA",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-november.htm"
    }
  },
  {
    "id": "fed-h15-20261127",
    "date": "2026-11-27",
    "at": "2026-11-27T21:15:00Z",
    "title": "Taxas de juros de referência nos EUA (H.15)",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-november.htm"
    }
  },
  {
    "id": "fed-h8-20261127",
    "date": "2026-11-27",
    "at": "2026-11-27T21:15:00Z",
    "title": "Ativos e passivos dos bancos comerciais dos EUA (H.8)",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-november.htm"
    }
  },
  {
    "id": "fed-h41-20261127",
    "date": "2026-11-27",
    "at": "2026-11-27T21:30:00Z",
    "title": "Balanço do Federal Reserve e reservas bancárias (H.4.1)",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-november.htm"
    }
  },
  {
    "id": "de-retail-20261130",
    "date": "2026-11-30",
    "at": "2026-11-30T07:00:00Z",
    "title": "Vendas do varejo alemão — outubro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Destatis",
      "url": "https://www.destatis.de/EN/Press/Dates/Weekly-Preview-Rebrush/_inhalt.html"
    }
  },
  {
    "id": "de-tradeprices-20261130",
    "date": "2026-11-30",
    "at": "2026-11-30T07:00:00Z",
    "title": "Preços de importação e exportação da Alemanha — outubro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Destatis",
      "url": "https://www.destatis.de/EN/Press/Dates/Weekly-Preview-Rebrush/_inhalt.html"
    }
  },
  {
    "id": "ec-shss-20261130",
    "date": "2026-11-30",
    "at": "2026-11-30T09:00:00Z",
    "title": "Títulos em carteira na zona do euro (SHSS)",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "BCE",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.pt.html"
    }
  },
  {
    "id": "it-confidence-20261130",
    "date": "2026-11-30",
    "at": "2026-11-30T09:00:00Z",
    "title": "Confiança dos consumidores e das empresas na Itália — novembro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Istat",
      "url": "https://www.istat.it/wp-content/uploads/2026/01/CALENDARIO-COMUNICATI-2026_10.11.pdf"
    }
  },
  {
    "id": "it-cpi-20261130",
    "date": "2026-11-30",
    "at": "2026-11-30T10:00:00Z",
    "title": "Inflação ao consumidor na Itália — prévia de novembro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Istat",
      "url": "https://www.istat.it/wp-content/uploads/2026/01/CALENDARIO-COMUNICATI-2026_10.11.pdf"
    }
  },
  {
    "id": "it-ppi-20261130",
    "date": "2026-11-30",
    "at": "2026-11-30T11:00:00Z",
    "title": "Preços ao produtor da indústria e da construção na Itália — outubro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Istat",
      "url": "https://www.istat.it/wp-content/uploads/2026/01/CALENDARIO-COMUNICATI-2026_10.11.pdf"
    }
  },
  {
    "id": "ec-econ-20261130",
    "date": "2026-11-30",
    "at": "2026-11-30T14:30:00Z",
    "title": "Christine Lagarde: audiência sobre política monetária no Parlamento Europeu",
    "currency": "EUR",
    "impact": "Alto",
    "source": {
      "label": "BCE",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.pt.html"
    }
  },
  {
    "id": "ch-pmi-20261130",
    "date": "2026-11-30",
    "at": "2026-11-30T14:45:00Z",
    "title": "Índice de atividade empresarial de Chicago (PMI) — novembro",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "ISM Chicago / MNI",
      "url": "https://chicago.ismworld.org/news-publications/reports/research-survey/"
    }
  },
  {
    "id": "tx-tmos-20261130",
    "date": "2026-11-30",
    "at": "2026-11-30T15:30:00Z",
    "title": "Pesquisa de atividade industrial do Texas — novembro",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Federal Reserve de Dallas",
      "url": "https://www.dallasfed.org/research/surveys/tmos/"
    }
  },
  {
    "id": "ec-esrb-20261130",
    "date": "2026-11-30",
    "at": "2026-11-30T16:30:00Z",
    "title": "Christine Lagarde: audiência sobre riscos ao sistema financeiro europeu",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "BCE",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.pt.html"
    }
  },
  {
    "id": "fed-h10-20261130",
    "date": "2026-11-30",
    "at": "2026-11-30T21:15:00Z",
    "title": "Taxas de câmbio de referência do Fed (H.10)",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-november.htm"
    }
  },
  {
    "id": "de-cpi-20261130",
    "date": "2026-11-30",
    "at": "2026-11-30T13:00:00Z",
    "title": "Inflação ao consumidor na Alemanha — prévia de novembro",
    "currency": "EUR",
    "impact": "Alto",
    "source": {
      "label": "Destatis",
      "url": "https://www.destatis.de/EN/Press/2026/11/PE26_417_611.html"
    }
  },
  {
    "id": "es-20261201",
    "date": "2026-12-01",
    "at": "2026-12-01T08:15:00Z",
    "title": "PMI industrial da Espanha",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "S&P Global",
      "url": "https://www.pmi.spglobal.com/Public/Home/PDF/UK_Rel_Dates"
    }
  },
  {
    "id": "it-20261201",
    "date": "2026-12-01",
    "at": "2026-12-01T08:45:00Z",
    "title": "PMI industrial da Itália",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "S&P Global",
      "url": "https://www.pmi.spglobal.com/Public/Home/PDF/UK_Rel_Dates"
    }
  },
  {
    "id": "fr-20261201",
    "date": "2026-12-01",
    "at": "2026-12-01T08:50:00Z",
    "title": "PMI industrial da França",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "S&P Global",
      "url": "https://www.pmi.spglobal.com/Public/Home/PDF/UK_Rel_Dates"
    }
  },
  {
    "id": "de-20261201",
    "date": "2026-12-01",
    "at": "2026-12-01T08:55:00Z",
    "title": "PMI industrial da Alemanha",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "S&P Global",
      "url": "https://www.pmi.spglobal.com/Public/Home/PDF/UK_Rel_Dates"
    }
  },
  {
    "id": "ea-20261201",
    "date": "2026-12-01",
    "at": "2026-12-01T09:00:00Z",
    "title": "PMI industrial da zona do euro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "S&P Global",
      "url": "https://www.pmi.spglobal.com/Public/Home/PDF/UK_Rel_Dates"
    }
  },
  {
    "id": "it-gdp-20261201",
    "date": "2026-12-01",
    "at": "2026-12-01T09:00:00Z",
    "title": "PIB da Itália — contas do terceiro trimestre",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Istat",
      "url": "https://www.istat.it/wp-content/uploads/2026/01/CALENDARIO-COMUNICATI-2026_10.11.pdf"
    }
  },
  {
    "id": "ea-hicp-20261201",
    "date": "2026-12-01",
    "at": "2026-12-01T10:00:00Z",
    "title": "Inflação da zona do euro — prévia de novembro",
    "currency": "EUR",
    "impact": "Alto",
    "source": {
      "label": "Eurostat",
      "url": "https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-18112026-ap?lang=en"
    }
  },
  {
    "id": "buch-20261201",
    "date": "2026-12-01",
    "at": "2026-12-01T13:30:00Z",
    "title": "Audiência de Claudia Buch sobre supervisão bancária europeia",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "BCE",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.pt.html"
    }
  },
  {
    "id": "us-20261201",
    "date": "2026-12-01",
    "at": "2026-12-01T14:45:00Z",
    "title": "PMI industrial dos EUA — S&P Global",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "S&P Global",
      "url": "https://www.pmi.spglobal.com/Public/Home/PDF/UK_Rel_Dates"
    }
  },
  {
    "id": "us-ism-20261201",
    "date": "2026-12-01",
    "at": "2026-12-01T15:00:00Z",
    "title": "PMI industrial dos EUA — ISM",
    "currency": "USD",
    "impact": "Alto",
    "source": {
      "label": "ISM",
      "url": "https://www.ismworld.org/supply-management-news-and-reports/reports/rob-report-calendar/"
    }
  },
  {
    "id": "us-census-20261201",
    "date": "2026-12-01",
    "at": "2026-12-01T15:00:00Z",
    "title": "Gastos com construção nos EUA — outubro",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "U.S. Census Bureau",
      "url": "https://www.census.gov/construction/c30/release.html"
    }
  },
  {
    "id": "us-tx-20261201",
    "date": "2026-12-01",
    "at": "2026-12-01T15:30:00Z",
    "title": "Pesquisa de atividade do setor de serviços do Texas",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve de Dallas",
      "url": "https://www.dallasfed.org/research/surveys/tssos"
    }
  },
  {
    "id": "bce-lagarde-20261202",
    "date": "2026-12-02",
    "at": "2026-12-02T08:40:00Z",
    "title": "Discurso de Christine Lagarde no EMERGE Europe",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "BCE",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "bce-mir-20261202",
    "date": "2026-12-02",
    "at": "2026-12-02T09:00:00Z",
    "title": "Taxas de juros bancárias na zona do euro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "BCE",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "eurostat-desemprego-20261202",
    "date": "2026-12-02",
    "at": "2026-12-02T10:00:00Z",
    "title": "Taxa de desemprego da zona do euro — outubro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Eurostat",
      "url": "https://ec.europa.eu/eurostat/web/main/news/euro-indicators/release-calendar?start=1795993200000&type=dayGridWeek"
    }
  },
  {
    "id": "us-adp-20261202",
    "date": "2026-12-02",
    "at": "2026-12-02T13:15:00Z",
    "title": "Emprego no setor privado dos EUA (ADP) — novembro",
    "currency": "USD",
    "impact": "Alto",
    "source": {
      "label": "ADP Research",
      "url": "https://mediacenter.adp.com/2026-11-04-ADP-National-Employment-Report-Private-Sector-Employment-Increased-by-86%2C000-Jobs-in-October"
    }
  },
  {
    "id": "us-qcew-20261202",
    "date": "2026-12-02",
    "at": "2026-12-02T15:00:00Z",
    "title": "Emprego e salários por condado nos EUA — 2º trimestre",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Bureau of Labor Statistics",
      "url": "https://www.bls.gov/schedule/2026/12_sched_list.htm"
    }
  },
  {
    "id": "us-metro-20261202",
    "date": "2026-12-02",
    "at": "2026-12-02T15:00:00Z",
    "title": "Emprego e desemprego nas regiões metropolitanas dos EUA — outubro",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Bureau of Labor Statistics",
      "url": "https://www.bls.gov/schedule/2026/12_sched_list.htm"
    }
  },
  {
    "id": "bce-lane-20261202",
    "date": "2026-12-02",
    "at": "2026-12-02T15:00:00Z",
    "title": "Palestra e sessão de perguntas com Philip Lane (BCE)",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "BCE",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "us-eia-20261202",
    "date": "2026-12-02",
    "at": "2026-12-02T15:30:00Z",
    "title": "Estoques semanais de petróleo dos EUA",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "EIA",
      "url": "https://www.eia.gov/petroleum/supply/weekly/schedule.php"
    }
  },
  {
    "id": "bce-schnabel-20261202",
    "date": "2026-12-02",
    "at": "2026-12-02T16:30:00Z",
    "title": "Participação de Isabel Schnabel no painel Alemanha 2035",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "BCE",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "bce-vujcic-20261202",
    "date": "2026-12-02",
    "at": "2026-12-02T17:30:00Z",
    "title": "Discurso de Boris Vujčić na conferência de estabilidade financeira do BCE",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "BCE",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "es-pmi-20261203",
    "date": "2026-12-03",
    "at": "2026-12-03T08:15:00Z",
    "title": "PMI de serviços — Espanha",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "S&P Global",
      "url": "https://www.pmi.spglobal.com/Public/Home/PDF/UK_Rel_Dates"
    }
  },
  {
    "id": "it-pmi-20261203",
    "date": "2026-12-03",
    "at": "2026-12-03T08:45:00Z",
    "title": "PMI de serviços — Itália",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "S&P Global",
      "url": "https://www.pmi.spglobal.com/Public/Home/PDF/UK_Rel_Dates"
    }
  },
  {
    "id": "fr-pmi-20261203",
    "date": "2026-12-03",
    "at": "2026-12-03T08:50:00Z",
    "title": "PMI de serviços — França",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "S&P Global",
      "url": "https://www.pmi.spglobal.com/Public/Home/PDF/UK_Rel_Dates"
    }
  },
  {
    "id": "de-pmi-20261203",
    "date": "2026-12-03",
    "at": "2026-12-03T08:55:00Z",
    "title": "PMI de serviços — Alemanha",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "S&P Global",
      "url": "https://www.pmi.spglobal.com/Public/Home/PDF/UK_Rel_Dates"
    }
  },
  {
    "id": "ea-pmi-20261203",
    "date": "2026-12-03",
    "at": "2026-12-03T09:00:00Z",
    "title": "PMI de serviços — zona do euro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "S&P Global",
      "url": "https://www.pmi.spglobal.com/Public/Home/PDF/UK_Rel_Dates"
    }
  },
  {
    "id": "ecb-lagarde-20261203",
    "date": "2026-12-03",
    "at": "2026-12-03T09:00:00Z",
    "title": "Conversa com Christine Lagarde no Fórum Bellevue, em Berlim",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "BCE",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "ea-ppi-20261203",
    "date": "2026-12-03",
    "at": "2026-12-03T10:00:00Z",
    "title": "Preços ao produtor industrial da zona do euro — outubro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Eurostat",
      "url": "https://ec.europa.eu/eurostat/web/products-euro-indicators/w/4-05112026-ap"
    }
  },
  {
    "id": "us-challenger-20261203",
    "date": "2026-12-03",
    "at": "2026-12-03T10:30:00Z",
    "title": "Cortes de empregos anunciados nos EUA — novembro",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Challenger, Gray & Christmas",
      "url": "https://www.challengergray.com/blog/2026-challenger-job-cut-report-release-calendar/"
    }
  },
  {
    "id": "us-claims-20261203",
    "date": "2026-12-03",
    "at": "2026-12-03T13:30:00Z",
    "title": "Pedidos iniciais de seguro-desemprego nos EUA",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Federal Reserve de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "us-pmi-20261203",
    "date": "2026-12-03",
    "at": "2026-12-03T14:45:00Z",
    "title": "PMI de serviços dos EUA — S&P Global",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "S&P Global",
      "url": "https://www.pmi.spglobal.com/Public/Home/PDF/UK_Rel_Dates"
    }
  },
  {
    "id": "us-ism-20261203",
    "date": "2026-12-03",
    "at": "2026-12-03T15:00:00Z",
    "title": "Índice ISM de atividade no setor de serviços dos EUA",
    "currency": "USD",
    "impact": "Alto",
    "source": {
      "label": "ISM",
      "url": "https://www.ismworld.org/supply-management-news-and-reports/reports/rob-report-calendar"
    }
  },
  {
    "id": "us-orders-20261203",
    "date": "2026-12-03",
    "at": "2026-12-03T15:00:00Z",
    "title": "Encomendas à indústria dos EUA — outubro",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "U.S. Census Bureau",
      "url": "https://www.census.gov/manufacturing/m3/release_schedule.html"
    }
  },
  {
    "id": "us-gas-20261203",
    "date": "2026-12-03",
    "at": "2026-12-03T15:30:00Z",
    "title": "Estoques semanais de gás natural nos EUA",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "EIA",
      "url": "https://ir.eia.gov/ngs/schedule.html"
    }
  },
  {
    "id": "eur-vujcic-20261204",
    "date": "2026-12-04",
    "at": "2026-12-04T08:15:00Z",
    "title": "Abertura de Boris Vujčić (BCE) na conferência sobre inteligência artificial",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "BCE",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "eur-pmi-construcao-20261204",
    "date": "2026-12-04",
    "at": "2026-12-04T08:30:00Z",
    "title": "PMI da construção — zona do euro, Alemanha, França e Itália",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "S&P Global",
      "url": "https://www.pmi.spglobal.com/Public/Home/PDF/UK_Rel_Dates"
    }
  },
  {
    "id": "eur-lane-20261204",
    "date": "2026-12-04",
    "at": "2026-12-04T13:00:00Z",
    "title": "Philip Lane (BCE) participa de painel sobre política fiscal europeia",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "BCE",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "us-payroll-20261204",
    "date": "2026-12-04",
    "at": "2026-12-04T13:30:00Z",
    "title": "Emprego nos EUA: vagas não agrícolas e taxa de desemprego — novembro",
    "currency": "USD",
    "impact": "Alto",
    "source": {
      "label": "BLS",
      "url": "https://www.bls.gov/schedule/2026/12_sched_list.htm"
    }
  },
  {
    "id": "us-michigan-20261204",
    "date": "2026-12-04",
    "at": "2026-12-04T15:00:00Z",
    "title": "Confiança do consumidor dos EUA — prévia de dezembro (Michigan)",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "us-gscpi-20261204",
    "date": "2026-12-04",
    "at": "2026-12-04T15:00:00Z",
    "title": "Índice de pressão sobre as cadeias globais de suprimentos",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "us-nowcast-20261204",
    "date": "2026-12-04",
    "at": "2026-12-04T17:45:00Z",
    "title": "Estimativa de crescimento do PIB dos EUA pelo Fed de Nova York",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "eur-bce-lane-cepr-20261205",
    "date": "2026-12-05",
    "at": "2026-12-05T16:00:00Z",
    "title": "Philip Lane (BCE) debate a volatilidade financeira e os riscos globais",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.pt.html"
    }
  },
  {
    "id": "de-orders-20261207",
    "date": "2026-12-07",
    "at": "2026-12-07T07:00:00Z",
    "title": "Pedidos e faturamento da indústria alemã — outubro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Destatis",
      "url": "https://www.destatis.de/EN/Press/Dates/Weekly-Preview-Rebrush/_inhalt.html"
    }
  },
  {
    "id": "eur-sentix-20261207",
    "date": "2026-12-07",
    "at": "2026-12-07T09:30:00Z",
    "title": "Confiança dos investidores na zona do euro — dezembro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "sentix",
      "url": "https://www.sentix.de/en/economic-index"
    }
  },
  {
    "id": "eur-gdp-20261207",
    "date": "2026-12-07",
    "at": "2026-12-07T10:00:00Z",
    "title": "PIB e emprego da zona do euro — 3º trimestre",
    "currency": "EUR",
    "impact": "Alto",
    "source": {
      "label": "Eurostat",
      "url": "https://ec.europa.eu/eurostat/web/main/news/euro-indicators/release-calendar?start=1796598000000&type=dayGridWeek"
    }
  },
  {
    "id": "eur-services-20261207",
    "date": "2026-12-07",
    "at": "2026-12-07T10:00:00Z",
    "title": "Produção do setor de serviços da zona do euro — setembro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Eurostat",
      "url": "https://ec.europa.eu/eurostat/web/main/news/euro-indicators/release-calendar?start=1796598000000&type=dayGridWeek"
    }
  },
  {
    "id": "eur-buch-20261207",
    "date": "2026-12-07",
    "at": "2026-12-07T15:45:00Z",
    "title": "Claudia Buch (BCE) participa do simpósio do CEPR em Paris",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "us-consumer-exp-20261207",
    "date": "2026-12-07",
    "at": "2026-12-07T16:00:00Z",
    "title": "Expectativas dos consumidores dos EUA",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "eur-theurer-20261207",
    "date": "2026-12-07",
    "at": "2026-12-07T16:00:00Z",
    "title": "Michael Theurer debate o futuro do dinheiro e das finanças na Europa",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Deutsche Bundesbank",
      "url": "https://www.bundesbank.de/en/press/dates/cepr-paris-symposium-centre-for-economic-policy-research-cepr--957030"
    }
  },
  {
    "id": "us-g19-20261207",
    "date": "2026-12-07",
    "at": "2026-12-07T20:00:00Z",
    "title": "Crédito ao consumidor nos EUA (G.19)",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-december.htm"
    }
  },
  {
    "id": "de-prod-20261208",
    "date": "2026-12-08",
    "at": "2026-12-08T07:00:00Z",
    "title": "Produção industrial da Alemanha — outubro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Destatis",
      "url": "https://www.destatis.de/EN/Press/Dates/Weekly-Preview-Rebrush/_inhalt.html"
    }
  },
  {
    "id": "us-adp-pulse-20261208",
    "date": "2026-12-08",
    "at": "2026-12-08T13:15:00Z",
    "title": "Emprego no setor privado dos EUA — estimativa semanal da ADP",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "ADP",
      "url": "https://mediacenter.adp.com/2026-11-24-ADP-National-Employment-Report-Preliminary-Estimate-for-November-7%2C-2026"
    }
  },
  {
    "id": "us-trade-20261208",
    "date": "2026-12-08",
    "at": "2026-12-08T13:30:00Z",
    "title": "Balança comercial dos EUA: bens e serviços — outubro",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Bureau of Economic Analysis",
      "url": "https://www.bea.gov/news/schedule"
    }
  },
  {
    "id": "us-productivity-20261208",
    "date": "2026-12-08",
    "at": "2026-12-08T13:30:00Z",
    "title": "Produtividade e custos do trabalho nos EUA — revisão do 3º trimestre",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Bureau of Labor Statistics",
      "url": "https://www.bls.gov/schedule/2026/12_sched_list.htm"
    }
  },
  {
    "id": "eur-ecb-balance-20261208",
    "date": "2026-12-08",
    "at": "2026-12-08T14:00:00Z",
    "title": "Balanço consolidado do Eurosistema",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "eur-ecb-app-pepp-20261208",
    "date": "2026-12-08",
    "at": "2026-12-08T14:00:00Z",
    "title": "Carteiras de compra de ativos do BCE (APP e PEPP) — dados semanais e mensais",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "us-nfib-20261208",
    "date": "2026-12-08",
    "at": null,
    "title": "Índice de otimismo das pequenas empresas dos EUA — novembro",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "NFIB",
      "url": "https://www.nfib.com/media-resources/"
    }
  },
  {
    "id": "us-fomc-start-20261208",
    "date": "2026-12-08",
    "at": null,
    "title": "Início da reunião do Fed — decisão de juros em 9/12",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-december.htm"
    }
  },
  {
    "id": "de-trade-20261209",
    "date": "2026-12-09",
    "at": "2026-12-09T07:00:00Z",
    "title": "Comércio exterior da Alemanha — outubro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Destatis",
      "url": "https://www.destatis.de/EN/Press/Dates/Weekly-Preview-Rebrush/_inhalt.html"
    }
  },
  {
    "id": "de-truck-20261209",
    "date": "2026-12-09",
    "at": "2026-12-09T07:00:00Z",
    "title": "Tráfego de caminhões nas estradas pedagiadas da Alemanha — novembro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Destatis",
      "url": "https://www.destatis.de/EN/Press/Dates/Weekly-Preview-Rebrush/_inhalt.html"
    }
  },
  {
    "id": "ecb-lagarde-20261209",
    "date": "2026-12-09",
    "at": "2026-12-09T09:10:00Z",
    "title": "Entrevista de Christine Lagarde, presidente do BCE",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "ecb-lane-20261209",
    "date": "2026-12-09",
    "at": "2026-12-09T12:55:00Z",
    "title": "Philip Lane, economista-chefe do BCE, participa do fórum do Financial Times",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "us-homes-20261209",
    "date": "2026-12-09",
    "at": "2026-12-09T15:00:00Z",
    "title": "Vendas de imóveis usados nos EUA — novembro",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "National Association of Realtors",
      "url": "https://www.nar.realtor/press-releases/nar-releases-2026-statistical-news-release-schedule"
    }
  },
  {
    "id": "us-wholesale-20261209",
    "date": "2026-12-09",
    "at": "2026-12-09T15:00:00Z",
    "title": "Vendas e estoques no atacado dos EUA — outubro",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "U.S. Census Bureau",
      "url": "https://www.census.gov/wholesale/release_schedule.html"
    }
  },
  {
    "id": "us-oil-20261209",
    "date": "2026-12-09",
    "at": "2026-12-09T15:30:00Z",
    "title": "Estoques semanais de petróleo nos EUA",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "EIA",
      "url": "https://www.eia.gov/petroleum/supply/weekly/schedule.php"
    }
  },
  {
    "id": "ecb-elderson-20261209",
    "date": "2026-12-09",
    "at": "2026-12-09T18:00:00Z",
    "title": "Frank Elderson (BCE) participa da cúpula Grand Continent",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "us-fomc-20261209",
    "date": "2026-12-09",
    "at": "2026-12-09T19:00:00Z",
    "title": "Decisão de juros do Fed e projeções econômicas",
    "currency": "USD",
    "impact": "Alto",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-december.htm"
    }
  },
  {
    "id": "us-fomc-press-20261209",
    "date": "2026-12-09",
    "at": "2026-12-09T19:30:00Z",
    "title": "Coletiva de imprensa do Fed após a decisão de juros",
    "currency": "USD",
    "impact": "Alto",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-december.htm"
    }
  },
  {
    "id": "eur-long-rates-20261210",
    "date": "2026-12-10",
    "at": "2026-12-10T09:00:00Z",
    "title": "Estatísticas de juros de longo prazo do BCE",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.pt.html"
    }
  },
  {
    "id": "eur-pensions-20261210",
    "date": "2026-12-10",
    "at": "2026-12-10T09:00:00Z",
    "title": "Fundos de pensão da zona do euro — estatísticas trimestrais",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.pt.html"
    }
  },
  {
    "id": "us-cpi-20261210",
    "date": "2026-12-10",
    "at": "2026-12-10T13:30:00Z",
    "title": "Inflação ao consumidor nos EUA (CPI) — novembro",
    "currency": "USD",
    "impact": "Alto",
    "source": {
      "label": "Bureau of Labor Statistics",
      "url": "https://www.bls.gov/schedule/2026/12_sched_list.htm"
    }
  },
  {
    "id": "us-earnings-20261210",
    "date": "2026-12-10",
    "at": "2026-12-10T13:30:00Z",
    "title": "Salários reais nos EUA — novembro",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Bureau of Labor Statistics",
      "url": "https://www.bls.gov/schedule/2026/12_sched_list.htm"
    }
  },
  {
    "id": "us-claims-20261210",
    "date": "2026-12-10",
    "at": "2026-12-10T13:30:00Z",
    "title": "Novos pedidos de seguro-desemprego nos EUA",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "us-state-income-20261210",
    "date": "2026-12-10",
    "at": "2026-12-10T13:30:00Z",
    "title": "Consumo e renda pessoal em termos reais por estado dos EUA — 2025",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Bureau of Economic Analysis",
      "url": "https://www.bea.gov/news/schedule"
    }
  },
  {
    "id": "eur-eurogroup-20261210",
    "date": "2026-12-10",
    "at": "2026-12-10T14:00:00Z",
    "title": "Reunião do Eurogrupo sobre a economia e os orçamentos da zona do euro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Conselho da União Europeia",
      "url": "https://www.consilium.europa.eu/pt/press/press-releases/2026/12/09/media-advisory-eurogroup-meeting-of-10-december-and-economic-and-financial-affairs-council-of-11-december-2026/"
    }
  },
  {
    "id": "eur-elderson-20261210",
    "date": "2026-12-10",
    "at": "2026-12-10T14:00:00Z",
    "title": "Frank Elderson (BCE) debate a competitividade dos bancos",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.pt.html"
    }
  },
  {
    "id": "us-fed-capital-20261210",
    "date": "2026-12-10",
    "at": "2026-12-10T15:00:00Z",
    "title": "Fed debate as regras de capital dos bancos",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/aboutthefed/boardmeetings/20261210open.htm"
    }
  },
  {
    "id": "eur-eurogroup-growth-20261210",
    "date": "2026-12-10",
    "at": "2026-12-10T16:15:00Z",
    "title": "Sessão ampliada do Eurogrupo sobre IA, produtividade e crescimento",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Conselho da União Europeia",
      "url": "https://www.consilium.europa.eu/pt/press/press-releases/2026/12/09/media-advisory-eurogroup-meeting-of-10-december-and-economic-and-financial-affairs-council-of-11-december-2026/"
    }
  },
  {
    "id": "us-wei-20261210",
    "date": "2026-12-10",
    "at": "2026-12-10T16:30:00Z",
    "title": "Índice semanal de atividade econômica dos EUA",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "us-z1-20261210",
    "date": "2026-12-10",
    "at": "2026-12-10T17:00:00Z",
    "title": "Contas financeiras dos EUA (Z.1)",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-december.htm"
    }
  },
  {
    "id": "eur-eurogroup-press-20261210",
    "date": "2026-12-10",
    "at": "2026-12-10T18:00:00Z",
    "title": "Coletiva de imprensa do Eurogrupo (horário aproximado)",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Conselho da União Europeia",
      "url": "https://www.consilium.europa.eu/pt/press/press-releases/2026/12/09/media-advisory-eurogroup-meeting-of-10-december-and-economic-and-financial-affairs-council-of-11-december-2026/"
    }
  },
  {
    "id": "fr-cpi-20261211",
    "date": "2026-12-11",
    "at": "2026-12-11T07:45:00Z",
    "title": "Inflação ao consumidor na França — resultado final de novembro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Insee",
      "url": "https://www.insee.fr/fr/statistiques/9161375"
    }
  },
  {
    "id": "it-production-20261211",
    "date": "2026-12-11",
    "at": "2026-12-11T09:00:00Z",
    "title": "Produção industrial da Itália — outubro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Istat",
      "url": "https://www.istat.it/wp-content/uploads/2026/01/CALENDARIO-COMUNICATI-2026_10.11.pdf"
    }
  },
  {
    "id": "eur-pay-20261211",
    "date": "2026-12-11",
    "at": "2026-12-11T09:00:00Z",
    "title": "Estatísticas trimestrais de pagamentos do BCE",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "eu-efta-20261211",
    "date": "2026-12-11",
    "at": "2026-12-11T09:00:00Z",
    "title": "Diálogo anual dos ministros das Finanças da UE e da Associação Europeia de Livre Comércio",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Conselho da União Europeia",
      "url": "https://www.consilium.europa.eu/pt/press/press-releases/2026/12/09/media-advisory-eurogroup-meeting-of-10-december-and-economic-and-financial-affairs-council-of-11-december-2026/"
    }
  },
  {
    "id": "eu-ecofin-20261211",
    "date": "2026-12-11",
    "at": "2026-12-11T10:00:00Z",
    "title": "Reunião dos ministros da Economia e das Finanças da UE (Ecofin)",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Conselho da União Europeia",
      "url": "https://www.consilium.europa.eu/pt/press/press-releases/2026/12/09/media-advisory-eurogroup-meeting-of-10-december-and-economic-and-financial-affairs-council-of-11-december-2026/"
    }
  },
  {
    "id": "it-labor-20261211",
    "date": "2026-12-11",
    "at": "2026-12-11T10:00:00Z",
    "title": "Mercado de trabalho da Itália — 3º trimestre",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Istat",
      "url": "https://www.istat.it/wp-content/uploads/2026/01/CALENDARIO-COMUNICATI-2026_10.11.pdf"
    }
  },
  {
    "id": "it-exports-20261211",
    "date": "2026-12-11",
    "at": "2026-12-11T11:00:00Z",
    "title": "Exportações das regiões italianas — janeiro a setembro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Istat",
      "url": "https://www.istat.it/wp-content/uploads/2026/01/CALENDARIO-COMUNICATI-2026_10.11.pdf"
    }
  },
  {
    "id": "eu-ecofin-press-20261211",
    "date": "2026-12-11",
    "at": "2026-12-11T12:15:00Z",
    "title": "Coletiva de imprensa do Ecofin (horário aproximado)",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Conselho da União Europeia",
      "url": "https://www.consilium.europa.eu/pt/press/press-releases/2026/12/09/media-advisory-eurogroup-meeting-of-10-december-and-economic-and-financial-affairs-council-of-11-december-2026/"
    }
  },
  {
    "id": "us-dsge-20261211",
    "date": "2026-12-11",
    "at": "2026-12-11T14:00:00Z",
    "title": "Projeções econômicas do modelo DSGE do Fed de Nova York",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "us-nowcast-20261211",
    "date": "2026-12-11",
    "at": "2026-12-11T17:45:00Z",
    "title": "Estimativa de crescimento do PIB dos EUA pelo Fed de Nova York",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "us-waller-20261211",
    "date": "2026-12-11",
    "at": "2026-12-11T19:00:00Z",
    "title": "Christopher Waller (Fed) debate sistemas de pagamento",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-december.htm"
    }
  },
  {
    "id": "us-cook-20261211",
    "date": "2026-12-11",
    "at": "2026-12-11T19:15:00Z",
    "title": "Lisa Cook (Fed) fala sobre a análise da estabilidade financeira",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-december.htm"
    }
  },
  {
    "id": "eu-csec-20261214",
    "date": "2026-12-14",
    "at": "2026-12-14T09:00:00Z",
    "title": "Emissões de títulos na área do euro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.es.html"
    }
  },
  {
    "id": "us-h10-20261214",
    "date": "2026-12-14",
    "at": "2026-12-14T21:15:00Z",
    "title": "Taxas de câmbio: boletim semanal do Fed (H.10)",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-December.htm"
    }
  },
  {
    "id": "us-g20-20261214",
    "date": "2026-12-14",
    "at": null,
    "title": "Cúpula do G20 em Miami — primeiro dia",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Conselho Europeu",
      "url": "https://www.consilium.europa.eu/en/meetings/international-summit/2026/12/14-15/"
    }
  },
  {
    "id": "eu-industrial-20261215",
    "date": "2026-12-15",
    "at": "2026-12-15T10:00:00Z",
    "title": "Produção industrial da zona do euro — outubro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Eurostat",
      "url": "https://ec.europa.eu/eurostat/en/web/products-euro-indicators/w/4-16112026-ap"
    }
  },
  {
    "id": "de-zew-20261215",
    "date": "2026-12-15",
    "at": "2026-12-15T10:05:00Z",
    "title": "Expectativas econômicas na Alemanha — pesquisa ZEW",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "ZEW",
      "url": "https://www.zew.de/en/press/latest-press-releases/2026-release-dates-for-zew-indicator-of-economic-sentiment-fixed"
    }
  },
  {
    "id": "eu-ras-20261215",
    "date": "2026-12-15",
    "at": "2026-12-15T11:00:00Z",
    "title": "Reservas internacionais e liquidez em moeda estrangeira do Eurosistema",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "BCE",
      "url": "https://www.ecb.europa.eu/press/calendars/statscal/html/index.en.html"
    }
  },
  {
    "id": "us-ppi-20261215",
    "date": "2026-12-15",
    "at": "2026-12-15T13:30:00Z",
    "title": "Inflação ao produtor dos EUA (PPI) — novembro",
    "currency": "USD",
    "impact": "Alto",
    "source": {
      "label": "BLS",
      "url": "https://www.bls.gov/schedule/2026/12_sched_list.htm"
    }
  },
  {
    "id": "us-empire-20261215",
    "date": "2026-12-15",
    "at": "2026-12-15T13:30:00Z",
    "title": "Atividade industrial de Nova York — índice Empire State",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "eu-app-20261215",
    "date": "2026-12-15",
    "at": "2026-12-15T14:00:00Z",
    "title": "Atualização dos programas de compra de ativos do BCE (APP e PEPP)",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "BCE",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.et.html"
    }
  },
  {
    "id": "eu-balance-20261215",
    "date": "2026-12-15",
    "at": "2026-12-15T14:00:00Z",
    "title": "Balanço financeiro consolidado do Eurosistema",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "BCE",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.et.html"
    }
  },
  {
    "id": "us-bowman-20261215",
    "date": "2026-12-15",
    "at": "2026-12-15T15:00:00Z",
    "title": "Michelle Bowman (Fed) depõe no Senado sobre supervisão bancária",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Senado dos EUA",
      "url": "https://www.banking.senate.gov/hearings/oversight-of-prudential-regulators/"
    }
  },
  {
    "id": "de-wholesale-20261215",
    "date": "2026-12-15",
    "at": null,
    "title": "Preços no atacado na Alemanha — novembro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Destatis",
      "url": "https://www.destatis.de/EN/Press/Dates/Weekly-Preview-Rebrush/_inhalt.html"
    }
  },
  {
    "id": "de-services-20261215",
    "date": "2026-12-15",
    "at": null,
    "title": "Faturamento do setor de serviços na Alemanha — setembro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Destatis",
      "url": "https://www.destatis.de/EN/Press/Dates/Weekly-Preview-Rebrush/_inhalt.html"
    }
  },
  {
    "id": "us-g20-20261215",
    "date": "2026-12-15",
    "at": null,
    "title": "Cúpula do G20 em Miami — segundo dia",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Conselho Europeu",
      "url": "https://www.consilium.europa.eu/en/press/press-releases/2026/12/11/weekly-schedule-of-president-antonio-costa/"
    }
  },
  {
    "id": "it-cpi-20261216",
    "date": "2026-12-16",
    "at": "2026-12-16T09:00:00Z",
    "title": "Inflação ao consumidor na Itália — resultado final de novembro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Istat",
      "url": "https://www.istat.it/wp-content/uploads/2026/01/CALENDARIO-COMUNICATI-2026_10.11.pdf"
    }
  },
  {
    "id": "it-trade-20261216",
    "date": "2026-12-16",
    "at": "2026-12-16T10:00:00Z",
    "title": "Comércio exterior e preços de importação da Itália — outubro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Istat",
      "url": "https://www.istat.it/wp-content/uploads/2026/01/CALENDARIO-COMUNICATI-2026_10.11.pdf"
    }
  },
  {
    "id": "eu-trade-20261216",
    "date": "2026-12-16",
    "at": "2026-12-16T10:00:00Z",
    "title": "Balança comercial de bens da zona do euro — outubro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Eurostat",
      "url": "https://ec.europa.eu/eurostat/news/euro-indicators/release-calendar?indicator=International+trade+in+goods"
    }
  },
  {
    "id": "eu-vac-20261216",
    "date": "2026-12-16",
    "at": "2026-12-16T10:00:00Z",
    "title": "Taxa de vagas de emprego não preenchidas na zona do euro — 3º trimestre",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Eurostat",
      "url": "https://ec.europa.eu/eurostat/en/web/products-euro-indicators/w/3-15092026-bp"
    }
  },
  {
    "id": "us-retail-20261216",
    "date": "2026-12-16",
    "at": "2026-12-16T13:30:00Z",
    "title": "Vendas no varejo dos EUA — estimativa inicial",
    "currency": "USD",
    "impact": "Alto",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "us-leaders-20261216",
    "date": "2026-12-16",
    "at": "2026-12-16T13:30:00Z",
    "title": "Pesquisa do Fed de Nova York com empresas do setor de serviços",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "us-industrial-20261216",
    "date": "2026-12-16",
    "at": "2026-12-16T14:15:00Z",
    "title": "Produção industrial e utilização da capacidade nos EUA",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "us-invent-20261216",
    "date": "2026-12-16",
    "at": "2026-12-16T15:00:00Z",
    "title": "Estoques das empresas nos EUA",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "us-outlook-20261216",
    "date": "2026-12-16",
    "at": "2026-12-16T15:00:00Z",
    "title": "Riscos para as perspectivas econômicas dos EUA — Fed de Nova York",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "us-energy-20261216",
    "date": "2026-12-16",
    "at": "2026-12-16T15:30:00Z",
    "title": "Pesquisa sobre o setor de energia — Fed de Dallas",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "us-oil-20261216",
    "date": "2026-12-16",
    "at": "2026-12-16T15:30:00Z",
    "title": "Estoques semanais de petróleo dos EUA",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "EIA",
      "url": "https://www.eia.gov/petroleum/supply/weekly/schedule.php"
    }
  },
  {
    "id": "eu-pmi-20261216",
    "date": "2026-12-16",
    "at": null,
    "title": "Prévia do PMI da zona do euro — dezembro",
    "currency": "EUR",
    "impact": "Alto",
    "source": {
      "label": "S&P Global",
      "url": "https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/12/resilient-growth-and-stubborn-inflation-five-things-to-watch-in-the-december-pmis"
    }
  },
  {
    "id": "us-pmi-20261216",
    "date": "2026-12-16",
    "at": null,
    "title": "Prévia do PMI dos EUA — dezembro",
    "currency": "USD",
    "impact": "Alto",
    "source": {
      "label": "S&P Global",
      "url": "https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/12/resilient-growth-and-stubborn-inflation-five-things-to-watch-in-the-december-pmis"
    }
  },
  {
    "id": "eu-ecbmeeting-20261216",
    "date": "2026-12-16",
    "at": null,
    "title": "Início da reunião de política monetária do BCE — sem anúncio de juros neste dia",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/mgcgc/html/index.en.html"
    }
  },
  {
    "id": "eu-funds-20261217",
    "date": "2026-12-17",
    "at": "2026-12-17T09:00:00Z",
    "title": "Estatísticas dos fundos de investimento da zona do euro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.pt.html"
    }
  },
  {
    "id": "de-ifo-20261217",
    "date": "2026-12-17",
    "at": "2026-12-17T09:30:00Z",
    "title": "Índice Ifo de confiança das empresas na Alemanha",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Instituto Ifo",
      "url": "https://www.ifo.de/en/ifo-business-climate-index-germany-december-2026"
    }
  },
  {
    "id": "eu-hicp-20261217",
    "date": "2026-12-17",
    "at": "2026-12-17T10:00:00Z",
    "title": "Inflação ao consumidor na zona do euro — dados finais de novembro",
    "currency": "EUR",
    "impact": "Alto",
    "source": {
      "label": "Eurostat",
      "url": "https://ec.europa.eu/eurostat/en/web/products-euro-indicators/w/2-01122026-ap"
    }
  },
  {
    "id": "eu-labour-20261217",
    "date": "2026-12-17",
    "at": "2026-12-17T10:00:00Z",
    "title": "Custo da mão de obra na zona do euro — 3º trimestre",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Eurostat",
      "url": "https://ec.europa.eu/eurostat/web/main/news/euro-indicators/release-calendar?start=1797202800000&type=dayGridWeek"
    }
  },
  {
    "id": "it-housing-20261217",
    "date": "2026-12-17",
    "at": "2026-12-17T10:00:00Z",
    "title": "Preços dos imóveis residenciais na Itália — 3º trimestre",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Istat",
      "url": "https://www.istat.it/wp-content/uploads/2026/01/CALENDARIO-COMUNICATI-2026_10.11.pdf"
    }
  },
  {
    "id": "eu-rates-20261217",
    "date": "2026-12-17",
    "at": "2026-12-17T13:15:00Z",
    "title": "Decisão de juros do Banco Central Europeu",
    "currency": "EUR",
    "impact": "Alto",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.pt.html"
    }
  },
  {
    "id": "us-claims-20261217",
    "date": "2026-12-17",
    "at": "2026-12-17T13:30:00Z",
    "title": "Pedidos iniciais de seguro-desemprego nos EUA",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "us-tradeprices-20261217",
    "date": "2026-12-17",
    "at": "2026-12-17T13:30:00Z",
    "title": "Preços de importação e exportação dos EUA — novembro",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "BLS",
      "url": "https://www.bls.gov/schedule/news_release/ximpim.htm"
    }
  },
  {
    "id": "us-housing-20261217",
    "date": "2026-12-17",
    "at": "2026-12-17T13:30:00Z",
    "title": "Construção residencial nos EUA: obras iniciadas e licenças — novembro",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Census Bureau",
      "url": "https://www.census.gov/construction/soc/schedule.html"
    }
  },
  {
    "id": "us-philly-20261217",
    "date": "2026-12-17",
    "at": "2026-12-17T13:30:00Z",
    "title": "Atividade industrial na região da Filadélfia — pesquisa do Fed",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "eu-presser-20261217",
    "date": "2026-12-17",
    "at": "2026-12-17T13:45:00Z",
    "title": "Coletiva do BCE sobre a decisão de juros",
    "currency": "EUR",
    "impact": "Alto",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.pt.html"
    }
  },
  {
    "id": "eu-proj-20261217",
    "date": "2026-12-17",
    "at": "2026-12-17T14:45:00Z",
    "title": "Projeções de inflação e crescimento do Eurosistema",
    "currency": "EUR",
    "impact": "Alto",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.pt.html"
    }
  },
  {
    "id": "us-pending-20261217",
    "date": "2026-12-17",
    "at": "2026-12-17T15:00:00Z",
    "title": "Contratos de venda de imóveis pendentes nos EUA",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "us-reserves-20261217",
    "date": "2026-12-17",
    "at": "2026-12-17T15:00:00Z",
    "title": "Demanda dos bancos por reservas — indicador do Fed de Nova York",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "eu-podcast-20261217",
    "date": "2026-12-17",
    "at": "2026-12-17T15:15:00Z",
    "title": "Christine Lagarde explica a decisão do BCE no podcast Euro Matters",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.pt.html"
    }
  },
  {
    "id": "us-wei-20261217",
    "date": "2026-12-17",
    "at": "2026-12-17T16:30:00Z",
    "title": "Índice semanal de atividade econômica dos EUA",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "us-scoos-20261217",
    "date": "2026-12-17",
    "at": "2026-12-17T19:00:00Z",
    "title": "Pesquisa do Fed sobre condições de financiamento de intermediários financeiros",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-December.htm"
    }
  },
  {
    "id": "de-ppi-20261218",
    "date": "2026-12-18",
    "at": "2026-12-18T07:00:00Z",
    "title": "Preços ao produtor industrial na Alemanha — novembro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Destatis",
      "url": "https://www.destatis.de/EN/Press/Dates/Weekly-Preview-Rebrush/_inhalt.html"
    }
  },
  {
    "id": "de-trade-20261218",
    "date": "2026-12-18",
    "at": "2026-12-18T07:00:00Z",
    "title": "Comércio exterior da Alemanha — dados detalhados de outubro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Destatis",
      "url": "https://www.destatis.de/EN/Press/Dates/Weekly-Preview-Rebrush/_inhalt.html"
    }
  },
  {
    "id": "de-sppi-20261218",
    "date": "2026-12-18",
    "at": "2026-12-18T07:00:00Z",
    "title": "Preços ao produtor de serviços na Alemanha — 3º trimestre",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Destatis",
      "url": "https://www.destatis.de/EN/Press/Dates/Weekly-Preview-Rebrush/_inhalt.html"
    }
  },
  {
    "id": "de-permits-20261218",
    "date": "2026-12-18",
    "at": "2026-12-18T07:00:00Z",
    "title": "Licenças de construção na Alemanha — outubro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Destatis",
      "url": "https://www.destatis.de/EN/Press/Dates/Weekly-Preview-Rebrush/_inhalt.html"
    }
  },
  {
    "id": "de-hospitality-20261218",
    "date": "2026-12-18",
    "at": "2026-12-18T07:00:00Z",
    "title": "Faturamento de hospedagem e alimentação na Alemanha — outubro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Destatis",
      "url": "https://www.destatis.de/EN/Press/Dates/Weekly-Preview-Rebrush/_inhalt.html"
    }
  },
  {
    "id": "eu-bop-20261218",
    "date": "2026-12-18",
    "at": "2026-12-18T09:00:00Z",
    "title": "Balanço de pagamentos da zona do euro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.pl.html"
    }
  },
  {
    "id": "eu-wages-20261218",
    "date": "2026-12-18",
    "at": "2026-12-18T09:00:00Z",
    "title": "Indicador de salários negociados do BCE",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.pl.html"
    }
  },
  {
    "id": "eu-sma-20261218",
    "date": "2026-12-18",
    "at": "2026-12-18T09:00:00Z",
    "title": "Pesquisa do BCE com analistas de política monetária — dezembro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.pl.html"
    }
  },
  {
    "id": "it-turnover-20261218",
    "date": "2026-12-18",
    "at": "2026-12-18T09:00:00Z",
    "title": "Faturamento da indústria e dos serviços na Itália — outubro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Istat",
      "url": "https://www.istat.it/wp-content/uploads/2026/01/CALENDARIO-COMUNICATI-2026_10.11.pdf"
    }
  },
  {
    "id": "de-outlook-20261218",
    "date": "2026-12-18",
    "at": "2026-12-18T10:00:00Z",
    "title": "Projeções do Bundesbank para a economia alemã",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Deutsche Bundesbank",
      "url": "https://www.bundesbank.de/en/press/dates/publication-of-selected-articles-bundesbank-monthly-report-december-2026--929476"
    }
  },
  {
    "id": "eu-construction-20261218",
    "date": "2026-12-18",
    "at": "2026-12-18T10:00:00Z",
    "title": "Produção da construção na zona do euro — outubro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Eurostat",
      "url": "https://ec.europa.eu/eurostat/en/web/products-euro-indicators/w/4-19112026-ap"
    }
  },
  {
    "id": "it-construction-20261218",
    "date": "2026-12-18",
    "at": "2026-12-18T10:00:00Z",
    "title": "Produção da construção na Itália — outubro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Istat",
      "url": "https://www.istat.it/wp-content/uploads/2026/01/CALENDARIO-COMUNICATI-2026_10.11.pdf"
    }
  },
  {
    "id": "us-external-20261218",
    "date": "2026-12-18",
    "at": "2026-12-18T13:30:00Z",
    "title": "Transações e posição de investimento internacional dos EUA — 3º trimestre",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "BEA",
      "url": "https://www.bea.gov/news/schedule"
    }
  },
  {
    "id": "us-mich-20261218",
    "date": "2026-12-18",
    "at": "2026-12-18T15:00:00Z",
    "title": "Confiança do consumidor nos EUA — pesquisa final de Michigan",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "us-laus-20261218",
    "date": "2026-12-18",
    "at": "2026-12-18T15:00:00Z",
    "title": "Emprego e desemprego por estado nos EUA — novembro",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "BLS",
      "url": "https://www.bls.gov/schedule/news_release/laus.htm"
    }
  },
  {
    "id": "us-consumption-20261218",
    "date": "2026-12-18",
    "at": "2026-12-18T15:00:00Z",
    "title": "Gastos dos consumidores por estado nos EUA — estatística trimestral experimental",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "BEA",
      "url": "https://www.bea.gov/news/schedule"
    }
  },
  {
    "id": "us-nowcast-20261218",
    "date": "2026-12-18",
    "at": "2026-12-18T17:45:00Z",
    "title": "Estimativa de crescimento do PIB dos EUA pelo Fed de Nova York",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "eu-gfs-20261221",
    "date": "2026-12-21",
    "at": "2026-12-21T09:00:00Z",
    "title": "Indicadores mensais de títulos da dívida pública da zona do euro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.nl.html"
    }
  },
  {
    "id": "eu-lane-20261221",
    "date": "2026-12-21",
    "at": "2026-12-21T11:30:00Z",
    "title": "Palestra de Philip Lane, do BCE, no Banco Central da Irlanda",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.nl.html"
    }
  },
  {
    "id": "us-cfnai-20261221",
    "date": "2026-12-21",
    "at": "2026-12-21T13:30:00Z",
    "title": "Índice de atividade econômica nacional do Fed de Chicago — novembro",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Fed de Chicago",
      "url": "https://www.chicagofed.org/research/data/data-release-calendar"
    }
  },
  {
    "id": "us-sce-20261221",
    "date": "2026-12-21",
    "at": "2026-12-21T16:00:00Z",
    "title": "Pesquisa do Fed de Nova York sobre o mercado de trabalho",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26"
    }
  },
  {
    "id": "us-cp-20261221",
    "date": "2026-12-21",
    "at": "2026-12-21T18:00:00Z",
    "title": "Boletim do Fed sobre títulos de dívida de curto prazo das empresas",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-December.htm"
    }
  },
  {
    "id": "us-h10-20261221",
    "date": "2026-12-21",
    "at": "2026-12-21T21:15:00Z",
    "title": "Taxas de câmbio: boletim semanal do Fed (H.10)",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-December.htm"
    }
  },
  {
    "id": "us-h15-20261221",
    "date": "2026-12-21",
    "at": "2026-12-21T21:15:00Z",
    "title": "Taxas de juros de referência do mercado dos EUA (H.15)",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-December.htm"
    }
  },
  {
    "id": "eu-confidence-20261221",
    "date": "2026-12-21",
    "at": null,
    "title": "Prévia da confiança do consumidor na zona do euro — dezembro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Comissão Europeia",
      "url": "https://economy-finance.ec.europa.eu/economic-forecast-and-surveys/business-and-consumer-surveys_en"
    }
  },
  {
    "id": "it-ppi-20261222",
    "date": "2026-12-22",
    "at": "2026-12-22T09:00:00Z",
    "title": "Preços ao produtor na indústria e na construção da Itália — novembro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Istat",
      "url": "https://www.istat.it/wp-content/uploads/2026/01/CALENDARIO-COMUNICATI-2026_10.11.pdf"
    }
  },
  {
    "id": "philly-nonmanufacturing-20261222",
    "date": "2026-12-22",
    "at": "2026-12-22T13:30:00Z",
    "title": "Atividade não industrial na região do Fed da Filadélfia",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "ecb-app-pepp-20261222",
    "date": "2026-12-22",
    "at": "2026-12-22T14:00:00Z",
    "title": "Carteiras de compra de ativos do BCE (APP e PEPP) — atualização semanal",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "BCE",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "ecb-balance-20261222",
    "date": "2026-12-22",
    "at": "2026-12-22T14:00:00Z",
    "title": "Balanço consolidado do Eurosistema",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "BCE",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "cb-confidence-20261222",
    "date": "2026-12-22",
    "at": "2026-12-22T15:00:00Z",
    "title": "Confiança do consumidor nos EUA — The Conference Board",
    "currency": "USD",
    "impact": "Alto",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "richmond-manufacturing-20261222",
    "date": "2026-12-22",
    "at": "2026-12-22T15:00:00Z",
    "title": "Atividade industrial na região do Fed de Richmond",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "chicago-cfsec-20261222",
    "date": "2026-12-22",
    "at": "2026-12-22T15:00:00Z",
    "title": "Condições econômicas na região do Fed de Chicago — dezembro",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Fed de Chicago",
      "url": "https://www.chicagofed.org/research/data/data-release-calendar"
    }
  },
  {
    "id": "fed-h6-20261222",
    "date": "2026-12-22",
    "at": "2026-12-22T18:00:00Z",
    "title": "Oferta de moeda nos EUA — agregados monetários (H.6)",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-December.htm"
    }
  },
  {
    "id": "es-pib-20261223",
    "date": "2026-12-23",
    "at": "2026-12-23T08:00:00Z",
    "title": "PIB da Espanha — 3º trimestre",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "INE (Espanha)",
      "url": "https://www.ine.es/dynt3/Calendario/calenHTML.htm"
    }
  },
  {
    "id": "es-ipri-20261223",
    "date": "2026-12-23",
    "at": "2026-12-23T08:00:00Z",
    "title": "Preços industriais na Espanha — novembro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "INE (Espanha)",
      "url": "https://www.ine.es/dynt3/Calendario/calenHTML.htm"
    }
  },
  {
    "id": "it-extra-ue-20261223",
    "date": "2026-12-23",
    "at": "2026-12-23T09:00:00Z",
    "title": "Comércio da Itália com países fora da União Europeia — novembro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Istat",
      "url": "https://www.istat.it/wp-content/uploads/2026/01/CALENDARIO-COMUNICATI-2026_10.11.pdf"
    }
  },
  {
    "id": "us-pce-20261223",
    "date": "2026-12-23",
    "at": "2026-12-23T13:30:00Z",
    "title": "Inflação PCE, renda e gastos pessoais nos EUA — novembro",
    "currency": "USD",
    "impact": "Alto",
    "source": {
      "label": "BEA",
      "url": "https://www.bea.gov/news/schedule?full=1"
    }
  },
  {
    "id": "us-gdp-20261223",
    "date": "2026-12-23",
    "at": "2026-12-23T13:30:00Z",
    "title": "PIB dos EUA (3ª estimativa) e lucros das empresas — 3º trimestre",
    "currency": "USD",
    "impact": "Alto",
    "source": {
      "label": "BEA",
      "url": "https://www.bea.gov/news/schedule?full=1"
    }
  },
  {
    "id": "us-durable-20261223",
    "date": "2026-12-23",
    "at": "2026-12-23T13:30:00Z",
    "title": "Pedidos de bens duráveis nos EUA — prévia de novembro",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "us-nfci-20261223",
    "date": "2026-12-23",
    "at": "2026-12-23T13:30:00Z",
    "title": "Índice de condições financeiras dos EUA — semana encerrada em 18/12",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Fed de Chicago",
      "url": "https://www.chicagofed.org/research/data/data-release-calendar"
    }
  },
  {
    "id": "us-new-homes-20261223",
    "date": "2026-12-23",
    "at": "2026-12-23T15:00:00Z",
    "title": "Vendas de casas novas nos EUA — novembro",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "us-cmdi-20261223",
    "date": "2026-12-23",
    "at": "2026-12-23T15:00:00Z",
    "title": "Índice de estresse no mercado de títulos de dívida das empresas dos EUA",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "us-eia-wpsr-20261223",
    "date": "2026-12-23",
    "at": "2026-12-23T15:30:00Z",
    "title": "Estoques semanais de petróleo bruto nos EUA",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "EIA",
      "url": "https://www.eia.gov/petroleum/supply/weekly/schedule.php"
    }
  },
  {
    "id": "ny-mct-20261224",
    "date": "2026-12-24",
    "at": "2026-12-24T15:00:00Z",
    "title": "Inflação tendencial nos EUA — estimativa do Fed de Nova York",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "us-wei-20261224",
    "date": "2026-12-24",
    "at": "2026-12-24T16:30:00Z",
    "title": "Índice semanal de atividade econômica dos EUA (WEI)",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "ny-nowcast-20261224",
    "date": "2026-12-24",
    "at": "2026-12-24T17:45:00Z",
    "title": "Estimativa do Fed de Nova York para o PIB dos EUA (Nowcast)",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Fed de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "nyse-early-close-20261224",
    "date": "2026-12-24",
    "at": "2026-12-24T18:00:00Z",
    "title": "Bolsa de Nova York: encerramento antecipado do pregão regular de ações",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "NYSE",
      "url": "https://www.nyse.com/trade/hours-calendars"
    }
  },
  {
    "id": "ecb-christmas-eve-20261224",
    "date": "2026-12-24",
    "at": null,
    "title": "Véspera de Natal: feriado no Banco Central Europeu",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "BCE",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "ecb-christmas-20261225",
    "date": "2026-12-25",
    "at": null,
    "title": "Natal: feriado no BCE e fechamento do sistema TARGET",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/ecb/contacts/working-hours/html/index.en.html"
    }
  },
  {
    "id": "nyse-christmas-20261225",
    "date": "2026-12-25",
    "at": null,
    "title": "Natal: Bolsa de Nova York sem pregão de ações",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "NYSE",
      "url": "https://www.nyse.com/trade/hours-calendars"
    }
  },
  {
    "id": "ecb-christmas-holiday-20261226",
    "date": "2026-12-26",
    "at": null,
    "title": "Segundo dia do feriado de Natal no BCE: sistema TARGET fechado",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/ecb/contacts/working-hours/html/index.en.html"
    }
  },
  {
    "id": "us-advance-20261228",
    "date": "2026-12-28",
    "at": "2026-12-28T13:30:00Z",
    "title": "Prévia do comércio de bens e dos estoques no atacado e no varejo dos EUA — novembro",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "U.S. Census Bureau",
      "url": "https://www.census.gov/economic-indicators/calendar-listview-2026.html"
    }
  },
  {
    "id": "tx-tmos-20261228",
    "date": "2026-12-28",
    "at": "2026-12-28T15:30:00Z",
    "title": "Atividade industrial no Texas — pesquisa de dezembro do Fed de Dallas",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Fed de Dallas",
      "url": "https://www.dallasfed.org/research/surveys/tmos/"
    }
  },
  {
    "id": "fed-h10-20261228",
    "date": "2026-12-28",
    "at": "2026-12-28T21:15:00Z",
    "title": "Taxas de câmbio do dólar — relatório semanal do Fed (H.10)",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-december.htm"
    }
  },
  {
    "id": "fed-h8-20261228",
    "date": "2026-12-28",
    "at": "2026-12-28T21:15:00Z",
    "title": "Ativos e passivos dos bancos comerciais dos EUA (H.8)",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-december.htm"
    }
  },
  {
    "id": "fed-h41-20261228",
    "date": "2026-12-28",
    "at": "2026-12-28T21:30:00Z",
    "title": "Balanço do Federal Reserve e reservas bancárias (H.4.1)",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-december.htm"
    }
  },
  {
    "id": "ine-iprix-iprim-20261229",
    "date": "2026-12-29",
    "at": "2026-12-29T08:00:00Z",
    "title": "Preços de exportação e importação de produtos industriais da Espanha — novembro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "INE da Espanha",
      "url": "https://www.ine.es/dynt3/Calendario/calenHTML.htm"
    }
  },
  {
    "id": "at-services-ppi-20261229",
    "date": "2026-12-29",
    "at": "2026-12-29T08:00:00Z",
    "title": "Preços ao produtor de serviços na Áustria — 3º trimestre",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Statistics Austria",
      "url": "https://www.statistik.at/en/media/weekly-preview"
    }
  },
  {
    "id": "fhfa-hpi-20261229",
    "date": "2026-12-29",
    "at": "2026-12-29T14:00:00Z",
    "title": "Índice de preços de imóveis dos EUA (FHFA) — outubro",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "FHFA",
      "url": "https://www.fhfa.gov/document/d/hpi/fhfa-house-price-index-report-2026q3#page=28"
    }
  },
  {
    "id": "sp-case-shiller-20261229",
    "date": "2026-12-29",
    "at": "2026-12-29T14:00:00Z",
    "title": "Preços de imóveis nos EUA — índices S&P Cotality Case-Shiller",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Federal Reserve de St. Louis (FRED)",
      "url": "https://fred.stlouisfed.org/releases/calendar?rid=199&vs=2026-12-29&ve=2026-12-29"
    }
  },
  {
    "id": "ecb-app-pepp-20261229",
    "date": "2026-12-29",
    "at": "2026-12-29T14:00:00Z",
    "title": "Atualização semanal dos programas de compra de ativos do BCE (APP e PEPP)",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "ecb-balance-20261229",
    "date": "2026-12-29",
    "at": "2026-12-29T14:00:00Z",
    "title": "Balanço consolidado semanal do Eurosistema",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "dallas-services-retail-20261229",
    "date": "2026-12-29",
    "at": "2026-12-29T15:30:00Z",
    "title": "Pesquisa do Fed de Dallas sobre serviços e varejo no Texas — dezembro",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve de Dallas",
      "url": "https://www.dallasfed.org/research/surveys/tssos"
    }
  },
  {
    "id": "es-ipc-20261230",
    "date": "2026-12-30",
    "at": "2026-12-30T08:00:00Z",
    "title": "Prévia da inflação na Espanha (IPC e índice harmonizado) — dezembro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "INE da Espanha",
      "url": "https://www.ine.es/dynt3/Calendario/calenHTML.htm"
    }
  },
  {
    "id": "es-varejo-20261230",
    "date": "2026-12-30",
    "at": "2026-12-30T08:00:00Z",
    "title": "Vendas no varejo da Espanha — novembro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "INE da Espanha",
      "url": "https://www.ine.es/dynt3/Calendario/calenHTML.htm"
    }
  },
  {
    "id": "es-contas-20261230",
    "date": "2026-12-30",
    "at": "2026-12-30T08:00:00Z",
    "title": "Contas não financeiras dos setores institucionais da Espanha — 3º trimestre",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "INE da Espanha",
      "url": "https://www.ine.es/dynt3/Calendario/calenHTML.htm"
    }
  },
  {
    "id": "at-ppi-20261230",
    "date": "2026-12-30",
    "at": "2026-12-30T08:00:00Z",
    "title": "Preços ao produtor industrial na Áustria — novembro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Statistics Austria",
      "url": "https://www.statistik.at/en/media/weekly-preview"
    }
  },
  {
    "id": "at-divida-20261230",
    "date": "2026-12-30",
    "at": "2026-12-30T08:00:00Z",
    "title": "Dívida pública da Áustria — 3º trimestre",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Statistics Austria",
      "url": "https://www.statistik.at/en/media/weekly-preview"
    }
  },
  {
    "id": "at-atividade-20261230",
    "date": "2026-12-30",
    "at": "2026-12-30T08:00:00Z",
    "title": "Indicadores de atividade da indústria e da construção na Áustria — setembro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Statistics Austria",
      "url": "https://www.statistik.at/en/media/weekly-preview"
    }
  },
  {
    "id": "ecb-moeda-20261230",
    "date": "2026-12-30",
    "at": "2026-12-30T09:00:00Z",
    "title": "Agregados monetários e crédito na zona do euro",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "ecb-balancos-20261230",
    "date": "2026-12-30",
    "at": "2026-12-30T09:00:00Z",
    "title": "Balanços por país das instituições financeiras monetárias da zona do euro, excluído o Eurosistema",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/press/calendars/weekly/html/index.en.html"
    }
  },
  {
    "id": "mni-pmi-20261230",
    "date": "2026-12-30",
    "at": "2026-12-30T14:45:00Z",
    "title": "Índice de atividade empresarial de Chicago (PMI) — dezembro",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "MNI Indicators",
      "url": "https://www.mnimarkets.com/chicago-business-barometer-aka-chicago-pmi-publication-calendar"
    }
  },
  {
    "id": "eia-petroleo-20261230",
    "date": "2026-12-30",
    "at": "2026-12-30T15:30:00Z",
    "title": "Estoques de petróleo dos EUA — relatório semanal da EIA",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "EIA",
      "url": "https://www.eia.gov/petroleum/supply/weekly/schedule.php"
    }
  },
  {
    "id": "fed-ata-20261230",
    "date": "2026-12-30",
    "at": "2026-12-30T19:00:00Z",
    "title": "Ata da reunião de política monetária do Fed (FOMC) de 8 e 9 de dezembro",
    "currency": "USD",
    "impact": "Alto",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-december.htm"
    }
  },
  {
    "id": "fi-combustiveis-20261231",
    "date": "2026-12-31",
    "at": "2026-12-31T06:00:00Z",
    "title": "Preços médios dos combustíveis líquidos na Finlândia — dezembro e balanço anual",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "Statistics Finland",
      "url": "https://stat.fi/en/all-statistics/future-releases?topic=ene"
    }
  },
  {
    "id": "gr-varejo-20261231",
    "date": "2026-12-31",
    "at": "2026-12-31T10:00:00Z",
    "title": "Vendas no varejo da Grécia — outubro",
    "currency": "EUR",
    "impact": "Baixo",
    "source": {
      "label": "ELSTAT",
      "url": "https://www.statistics.gr/documents/20181/16784295/CALENDAR_2026_ENG.pdf/a575145b-6a6b-403e-2a00-579ab0e568bd#page=14"
    }
  },
  {
    "id": "ny-claims-20261231",
    "date": "2026-12-31",
    "at": "2026-12-31T13:30:00Z",
    "title": "Pedidos iniciais de seguro-desemprego nos EUA",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "Federal Reserve de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "eia-gas-20261231",
    "date": "2026-12-31",
    "at": "2026-12-31T15:30:00Z",
    "title": "Estoques semanais de gás natural nos EUA",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "EIA",
      "url": "https://ir.eia.gov/ngs/schedule.html"
    }
  },
  {
    "id": "ny-wei-20261231",
    "date": "2026-12-31",
    "at": "2026-12-31T16:30:00Z",
    "title": "Índice semanal de atividade econômica dos EUA (WEI)",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "ny-nowcast-20261231",
    "date": "2026-12-31",
    "at": "2026-12-31T17:45:00Z",
    "title": "Estimativa de crescimento do PIB dos EUA pelo Fed de Nova York (Nowcast)",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve de Nova York",
      "url": "https://www.newyorkfed.org/research/calendars/i-dec26.html"
    }
  },
  {
    "id": "fed-h41-20261231",
    "date": "2026-12-31",
    "at": "2026-12-31T21:30:00Z",
    "title": "Balanço do Federal Reserve e reservas bancárias (H.4.1)",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2026-december.htm"
    }
  },
  {
    "id": "ecb-new-year-20270101",
    "date": "2027-01-01",
    "at": null,
    "title": "Ano-Novo (dia inteiro): BCE e sistema de pagamentos TARGET fechados",
    "currency": "EUR",
    "impact": "Moderado",
    "source": {
      "label": "Banco Central Europeu",
      "url": "https://www.ecb.europa.eu/ecb/contacts/working-hours/html/index.en.html"
    }
  },
  {
    "id": "nyse-new-year-20270101",
    "date": "2027-01-01",
    "at": null,
    "title": "Ano-Novo (dia inteiro): Bolsa de Nova York sem pregão de ações",
    "currency": "USD",
    "impact": "Moderado",
    "source": {
      "label": "NYSE",
      "url": "https://www.nyse.com/trade/hours-calendars"
    }
  },
  {
    "id": "fed-new-year-20270101",
    "date": "2027-01-01",
    "at": null,
    "title": "Ano-Novo: divulgações estatísticas diárias e semanais do Fed adiadas para 4 de janeiro",
    "currency": "USD",
    "impact": "Baixo",
    "source": {
      "label": "Federal Reserve",
      "url": "https://www.federalreserve.gov/newsevents/2027-january.htm"
    }
  }
];
