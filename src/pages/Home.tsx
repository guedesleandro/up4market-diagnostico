import { useNavigate } from 'react-router-dom';
import { PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader className="text-center space-y-4">
          <CardTitle className="text-3xl md:text-4xl font-bold text-gray-900">
            Diagnóstico Empresarial
          </CardTitle>
          <CardDescription className="text-lg text-gray-600">
            Avalie o nível de preparação da sua empresa em três áreas estratégicas: Marketing, Comercial e Internacionalização.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-gray-700">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <span>9 perguntas objetivas</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <span>Resultado imediato</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <span>Avaliação completa em menos de 5 minutos</span>
            </div>
          </div>
          <Button
            onClick={() => navigate('/quiz')}
            className="w-full h-12 text-lg font-semibold"
            size="lg"
          >
            Iniciar Diagnóstico
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
