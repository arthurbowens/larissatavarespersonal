import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly currentYear = new Date().getFullYear();
  protected readonly menuOpen = signal(false);

  protected readonly whatsappUrl =
    'https://wa.me/5579999999999?text=Ol%C3%A1%20Larissa!%20Vi%20seu%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20o%20treinamento%20personalizado.';

  protected readonly navLinks = [
    { label: 'Início', href: '#inicio' },
    { label: 'Pilares', href: '#pilares' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Método', href: '#metodo' },
    { label: 'Contato', href: '#contato' },
  ];

  protected readonly pilares = [
    {
      title: 'Longevidade',
      description:
        'Treinos que respeitam seu corpo hoje e constroem saúde para os próximos anos — força, equilíbrio e hábitos sustentáveis.',
      icon: 'heart',
    },
    {
      title: 'Mobilidade',
      description:
        'Amplitude de movimento, postura e liberdade no dia a dia. Menos dores, mais confiança em cada gesto.',
      icon: 'move',
    },
    {
      title: 'Performance funcional',
      description:
        'Força e condicionamento aplicados à vida real: subir escadas, carregar peso, brincar com os filhos sem limitações.',
      icon: 'zap',
    },
  ];

  protected readonly metodo = [
    {
      step: '01',
      title: 'Avaliação personalizada',
      text: 'Entendemos sua rotina, histórico e objetivos para montar um plano sob medida.',
    },
    {
      step: '02',
      title: 'Treino inteligente',
      text: 'Sessões progressivas com técnica, segurança e foco no que realmente importa para você.',
    },
    {
      step: '03',
      title: 'Acompanhamento contínuo',
      text: 'Ajustes semanais, feedback constante e motivação para manter consistência e resultados.',
    },
  ];

  protected readonly depoimentos = [
    {
      text: 'Depois de meses com dor no joelho, voltei a treinar com segurança. A Larissa explica cada movimento e me faz sentir confiante.',
      author: 'Cliente — Aracaju',
    },
    {
      text: 'Não é academia genérica. É treino pensado para mim, com evolução real em mobilidade e disposição no trabalho.',
      author: 'Cliente — Aracaju',
    },
    {
      text: 'Profissional, atenciosa e exigente no melhor sentido. Recomendo para quem quer resultado com método.',
      author: 'Cliente — Aracaju',
    },
  ];

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
