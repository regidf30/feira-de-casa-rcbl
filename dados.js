const CATALOGO = [
  { id: 'arroz', nome: 'Arroz Branco 5kg', marcas: ['Tio João', 'Camil', 'Cristal'],
    precos: {
      'Assaí Atacadista': { 'Tio João': 27.90, 'Camil': 25.50, 'Cristal': 21.90, promo: ['Cristal'] },
      'Atacadão': { 'Tio João': 26.80, 'Camil': 24.90, 'Cristal': 22.40, promo: ['Tio João', 'Camil'] },
      'Tatico': { 'Tio João': 28.90, 'Camil': 26.90, 'Cristal': 20.99, promo: ['Cristal'] },
      'Dona de Casa': { 'Tio João': 29.50, 'Camil': 27.20, 'Cristal': 23.50, promo: [] }
    }
  },
  { id: 'feijao', nome: 'Feijão Carioca 1kg', marcas: ['Kicaldo', 'Camil', 'Broto Legal'],
    precos: {
      'Assaí Atacadista': { 'Kicaldo': 6.49, 'Camil': 7.20, 'Broto Legal': 7.80, promo: ['Kicaldo'] },
      'Atacadão': { 'Kicaldo': 6.79, 'Camil': 6.99, 'Broto Legal': 7.50, promo: [] },
      'Tatico': { 'Kicaldo': 5.99, 'Camil': 7.40, 'Broto Legal': 7.90, promo: ['Kicaldo'] },
      'Dona de Casa': { 'Kicaldo': 7.10, 'Camil': 6.89, 'Broto Legal': 7.99, promo: ['Camil'] }
    }
  },
  { id: 'cafe', nome: 'Café Torrado 500g', marcas: ['Pilão', 'Melitta', '3 Corações'],
    precos: {
      'Assaí Atacadista': { 'Pilão': 17.90, 'Melitta': 18.20, '3 Corações': 16.90, promo: ['3 Corações'] },
      'Atacadão': { 'Pilão': 16.49, 'Melitta': 17.50, '3 Corações': 17.20, promo: ['Pilão'] },
      'Tatico': { 'Pilão': 18.50, 'Melitta': 16.80, '3 Corações': 17.90, promo: ['Melitta'] },
      'Dona de Casa': { 'Pilão': 18.90, 'Melitta': 18.90, '3 Corações': 16.49, promo: ['3 Corações'] }
    }
  },
  { id: 'leite', nome: 'Leite Integral 1L', marcas: ['Itambé', 'Piracanjuba', 'Italac'],
    precos: {
      'Assaí Atacadista': { 'Itambé': 4.69, 'Piracanjuba': 4.59, 'Italac': 4.19, promo: ['Italac'] },
      'Atacadão': { 'Itambé': 4.49, 'Piracanjuba': 4.39, 'Italac': 4.29, promo: ['Piracanjuba'] },
      'Tatico': { 'Itambé': 4.89, 'Piracanjuba': 4.79, 'Italac': 3.99, promo: ['Italac'] },
      'Dona de Casa': { 'Itambé': 4.99, 'Piracanjuba': 4.69, 'Italac': 4.49, promo: [] }
    }
  },
  { id: 'sabao', nome: 'Sabão em Pó 1,6kg', marcas: ['Omo', 'Brilhante', 'Tixan Ypê'],
    precos: {
      'Assaí Atacadista': { 'Omo': 21.90, 'Brilhante': 16.50, 'Tixan Ypê': 14.90, promo: ['Tixan Ypê'] },
      'Atacadão': { 'Omo': 19.99, 'Brilhante': 15.90, 'Tixan Ypê': 15.40, promo: ['Omo'] },
      'Tatico': { 'Omo': 22.90, 'Brilhante': 14.99, 'Tixan Ypê': 15.90, promo: ['Brilhante'] },
      'Dona de Casa': { 'Omo': 23.50, 'Brilhante': 17.20, 'Tixan Ypê': 16.20, promo: [] }
    }
  }
];

const RAS_DF = {
  'Ceilândia': ['Assaí Atacadista', 'Atacadão', 'Tatico'],
  'Taguatinga': ['Assaí Atacadista', 'Atacadão', 'Tatico', 'Dona de Casa'],
  'Águas Claras': ['Atacadão', 'Dona de Casa'],
  'Plano Piloto': ['Assaí Atacadista', 'Dona de Casa'],
  'Samambaia': ['Tatico', 'Atacadão']
};
