import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, Briefcase, Globe, Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { useDiagnostic } from '@/context/DiagnosticContext';

const AREAS = [
  {
    key: 'marketing' as const,
    label: 'Marketing',
    icon: TrendingUp,
    bgColorClass: 'bg-blue-100',
    iconColorClass: 'text-gray-900',
    description: 'Avaliação da presença digital, estratégia de conteúdo e conhecimento da marca',
  },
  {
    key: 'commercial' as const,
    label: 'Comercial',
    icon: Briefcase,
    bgColorClass: 'bg-green-100',
    iconColorClass: 'text-gray-900',
    description: 'Avaliação do processo de vendas, relacionamento com clientes e preparação da equipe',
  },
  {
    key: 'internationalization' as const,
    label: 'Internacionalização',
    icon: Globe,
    bgColorClass: 'bg-orange-100',
    iconColorClass: 'text-gray-900',
    description: 'Avaliação do conhecimento sobre mercados internacionais e capacidade de expansão',
  },
];

const getScoreColor = (score: number) => {
  if (score >= 80) return 'text-green-600';
  if (score >= 60) return 'text-blue-600';
  if (score >= 40) return 'text-yellow-600';
  return 'text-red-600';
};

const getScoreBadgeVariant = (score: number): 'default' | 'secondary' | 'destructive' | 'outline' => {
  if (score >= 80) return 'default';
  if (score >= 60) return 'secondary';
  if (score >= 40) return 'outline';
  return 'destructive';
};

const getScoreLabel = (score: number) => {
  if (score >= 80) return 'Excelente';
  if (score >= 60) return 'Bom';
  if (score >= 40) return 'Regular';
  return 'Precisa Melhorar';
};

export default function Results() {
  const navigate = useNavigate();
  const { state, resetDiagnostic } = useDiagnostic();

  useEffect(() => {
    if (!state.scores) {
      navigate('/');
    }
  }, [state.scores, navigate]);

  if (!state.scores) {
    return null;
  }

  const overallScore = Math.round(
    (state.scores.marketing + state.scores.commercial + state.scores.internationalization) / 3
  );

  return (
    <div className="min-h-screen bg-white px-4 py-8">
      <div className="max-w-5xl mx-auto space-y-8">
        <Button
          variant="ghost"
          onClick={() => {
            resetDiagnostic();
            navigate('/');
          }}
        >
          <ArrowLeft className="w-4 h-4 mr-2 text-gray-900" />
          Voltar para home
        </Button>
        <Card className="shadow-lg">
          <CardHeader className="text-center space-y-4">
            <CardTitle className="text-3xl md:text-4xl font-bold text-gray-900">
              Resultado do Diagnóstico
            </CardTitle>
            <CardDescription className="text-lg">
              Nível de preparação da sua empresa
            </CardDescription>
            <div className="pt-4">
              <div className={`text-5xl md:text-6xl font-bold ${getScoreColor(overallScore)}`}>
                {overallScore}
              </div>
              <div className="text-xl text-gray-600 mt-2">
                <Badge variant={getScoreBadgeVariant(overallScore)} className="text-lg px-4 py-1">
                  {getScoreLabel(overallScore)}
                </Badge>
              </div>
            </div>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {AREAS.map((area) => {
            const Icon = area.icon;
            const score = state.scores![area.key];
            return (
              <Card key={area.key} className="shadow-lg">
                <CardHeader className="space-y-4">
                  <div className="flex items-center justify-between">
                      <Icon className={`w-6 h-6 ${area.iconColorClass}`} />
                    <Badge variant={getScoreBadgeVariant(score)}>
                      {getScoreLabel(score)}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">
                    {area.label}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {area.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Score</span>
                      <span className={`text-2xl font-bold ${getScoreColor(score)}`}>
                        {score}
                      </span>
                    </div>
                    <Progress value={score} className="h-3" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Box de Recomendações */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900">
              Recomendações para Melhoria
            </CardTitle>
            <CardDescription className="text-base">
              Produtos e serviços personalizados para fortalecer suas áreas de desenvolvimento
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {(() => {
              // Identifica áreas com pontuação baixa (< 60)
              const weakAreas = AREAS.filter((area) => state.scores![area.key] < 60);
              
              if (weakAreas.length === 0) {
                return (
                  <p className="text-center text-gray-600 py-8">
                    Parabéns! Suas pontuações estão em bom nível. Continue mantendo o foco em todas as áreas.
                  </p>
                );
              }

              // Dados de recomendações por área
              const recommendations: Record<string, Array<{
                type: 'curso' | 'ebook' | 'consultoria';
                title: string;
                description: string;
                topics: string[];
                price: number;
              }>> = {
                marketing: [
                  {
                    type: 'curso',
                    title: 'Curso Completo de Marketing Digital',
                    description: 'Aprenda estratégias de marketing digital, SEO, redes sociais e conteúdo para expandir sua presença online.',
                    topics: ['SEO e Otimização', 'Redes Sociais', 'Marketing de Conteúdo', 'E-mail Marketing'],
                    price: 299,
                  },
                  {
                    type: 'ebook',
                    title: 'Guia Prático de Marketing Digital',
                    description: 'E-book completo com estratégias práticas e cases de sucesso para implementar em seu negócio.',
                    topics: ['Estratégias Comprovadas', 'Métricas e KPIs', 'Ferramentas Essenciais'],
                    price: 49,
                  },
                  {
                    type: 'consultoria',
                    title: 'Consultoria Estratégica de Marketing',
                    description: 'Sessões personalizadas com especialistas para desenvolver sua estratégia de marketing digital.',
                    topics: ['Planejamento Estratégico', 'Análise de Mercado', 'Implementação Personalizada'],
                    price: 899,
                  },
                ],
                commercial: [
                  {
                    type: 'curso',
                    title: 'Curso de Vendas e Relacionamento',
                    description: 'Desenvolva técnicas avançadas de vendas, negociação e relacionamento com clientes.',
                    topics: ['Técnicas de Vendas', 'Negociação', 'Gestão de Clientes', 'CRM'],
                    price: 349,
                  },
                  {
                    type: 'ebook',
                    title: 'Manual de Vendas Eficazes',
                    description: 'E-book com metodologias testadas para aumentar suas conversões e fechar mais negócios.',
                    topics: ['Prospecção', 'Apresentação de Produtos', 'Fechamento de Vendas'],
                    price: 59,
                  },
                  {
                    type: 'consultoria',
                    title: 'Consultoria Comercial',
                    description: 'Análise completa do seu processo comercial com plano de ação personalizado.',
                    topics: ['Análise de Processo', 'Treinamento de Equipe', 'Otimização de Vendas'],
                    price: 1299,
                  },
                ],
                internationalization: [
                  {
                    type: 'curso',
                    title: 'Curso de Internacionalização',
                    description: 'Aprenda a expandir seu negócio para mercados internacionais com estratégias práticas.',
                    topics: ['Análise de Mercados', 'Regulamentações', 'Logística Internacional', 'Marketing Global'],
                    price: 399,
                  },
                  {
                    type: 'ebook',
                    title: 'Guia de Expansão Internacional',
                    description: 'E-book completo com checklists e guias para iniciar sua expansão internacional.',
                    topics: ['Seleção de Mercados', 'Documentação Necessária', 'Estratégias de Entrada'],
                    price: 69,
                  },
                  {
                    type: 'consultoria',
                    title: 'Consultoria de Internacionalização',
                    description: 'Acompanhamento especializado para planejar e executar sua expansão internacional.',
                    topics: ['Planejamento Estratégico', 'Análise de Mercados-Alvo', 'Implementação'],
                    price: 1999,
                  },
                ],
              };

              return (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {weakAreas.flatMap((area) => 
                    recommendations[area.key]?.map((item, index) => (
                      <Card key={`${area.key}-${index}`} className="border-2 flex flex-col">
                        <CardHeader className="flex-grow">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="text-xs">
                              {item.type === 'curso' ? '🎓 Curso' : item.type === 'ebook' ? '📚 E-book' : '💼 Consultoria'}
                            </Badge>
                            <Badge variant="secondary" className="text-xs">
                              {area.label}
                            </Badge>
                          </div>
                          <CardTitle className="text-lg font-bold text-gray-900 mb-2">
                            {item.title}
                          </CardTitle>
                          <CardDescription className="text-sm mb-4">
                            {item.description}
                          </CardDescription>
                          <div className="space-y-2">
                            <p className="text-xs font-semibold text-gray-700">Tópicos que pode melhorar:</p>
                            <ul className="list-disc list-inside text-xs text-gray-600 space-y-1">
                              {item.topics.map((topic, topicIndex) => (
                                <li key={topicIndex}>{topic}</li>
                              ))}
                            </ul>
                          </div>
                        </CardHeader>
                        <CardContent className="mt-auto pt-0 space-y-4">
                          <div className="flex items-baseline gap-1">
                            <span className="text-2xl font-bold text-gray-900">{item.price}</span>
                            <span className="text-sm text-gray-600">€</span>
                          </div>
                          <Button className="w-full">
                            Comprar
                          </Button>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              );
            })()}
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="outline"
                onClick={() => {
                  resetDiagnostic();
                  navigate('/');
                }}
                className="flex-1 sm:flex-initial"
              >
                <Home className="w-4 h-4 mr-2 text-gray-900" />
                Voltar ao Início
              </Button>
              <Button
                onClick={() => {
                  resetDiagnostic();
                  navigate('/quiz');
                }}
                className="flex-1 sm:flex-initial"
              >
                Fazer Novo Diagnóstico
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
