export const site = {
  doctor: 'Dr. Rafael Monteiro', brand: 'Rafael Monteiro Odontologia', specialty: 'Odontologia estética e reabilitação oral',
  whatsapp: '5551999999999', whatsappMessage: 'Olá! Gostaria de agendar uma avaliação para conversar sobre meu sorriso.',
  instagram: 'https://instagram.com/rafaelmonteiroodontologia', maps: 'https://maps.google.com/?q=Rua+Luciana+de+Abreu,+472,+Moinhos+de+Vento,+Porto+Alegre',
  address: 'Rua Luciana de Abreu, 472 — Moinhos de Vento', city: 'Porto Alegre — RS', hours: 'Segunda a sexta, das 9h às 18h',
  seo: { title: 'Rafael Monteiro Odontologia | Estética dental em Porto Alegre', description: 'Odontologia estética e reabilitação oral em Moinhos de Vento, Porto Alegre. Planejamento individual para um sorriso naturalmente seu.' },
  images: {
    hero: 'https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?auto=format&fit=crop&w=1600&q=85',
    treatment: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=80',
    doctor: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=1000&q=80',
    before: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1000&q=75',
    after: 'https://images.unsplash.com/photo-1606265752439-1f18756aa2c3?auto=format&fit=crop&w=1000&q=75',
    instagram: ['https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=500&q=70','https://images.unsplash.com/photo-1606265752439-1f18756aa2c3?auto=format&fit=crop&w=500&q=70','https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=510&q=70','https://images.unsplash.com/photo-1606265752439-1f18756aa2c3?auto=format&fit=crop&w=510&q=70','https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=520&q=70','https://images.unsplash.com/photo-1606265752439-1f18756aa2c3?auto=format&fit=crop&w=520&q=70'],
  },
  treatments: ['Lentes de contato dental', 'Clareamento dental', 'Reabilitação oral', 'Estética dental'],
  testimonials: [
    { quote: 'Eu queria melhorar meu sorriso, mas tinha muito medo de algo artificial. Na avaliação, entendi que cada detalhe seria pensado para mim.', name: 'Mariana R.', role: 'Paciente de estética dental' },
    { quote: 'O cuidado começa antes do tratamento. Saí da primeira conversa com segurança e um plano claro, sem promessas exageradas.', name: 'Eduardo F.', role: 'Paciente de reabilitação oral' },
    { quote: 'O resultado respeitou meus traços e a minha rotina. Foi uma experiência muito atenciosa, do começo ao acompanhamento.', name: 'Camila S.', role: 'Paciente de lentes de contato' },
  ],
};
export const whatsAppUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`;
