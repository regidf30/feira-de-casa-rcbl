const CATALOGO = [
  { id: 'arroz', categoria: 'Mercearia', nome: 'Arroz Branco 5kg', marcas: ['Tio João', 'Camil', 'Cristal', 'Paiol', 'Urbano', 'Prato Fino', 'Namorado'],
    precos: {}
  },
  { id: 'feijao', categoria: 'Mercearia', nome: 'Feijão Carioca 1kg', marcas: ['Kicaldo', 'Camil', 'Broto Legal', 'Tio Jorge', 'Caldo Bom', 'Namorado'],
    precos: {}
  },
  { id: 'oleo', categoria: 'Mercearia', nome: 'Óleo de Soja 900ml', marcas: ['Soya', 'Liza', 'Concordia', 'Vila Velha', 'Cocamar'],
    precos: {}
  },
  { id: 'cafe', categoria: 'Mercearia', nome: 'Café Torrado 500g', marcas: ['Pilão', 'Melitta', '3 Corações', 'Café do Sítio', 'Caboclo', 'Utam', 'Santa Clara', 'Baggio'],
    precos: {}
  },
  { id: 'acucar', categoria: 'Mercearia', nome: 'Açúcar Cristal 5kg', marcas: ['União', 'Cristal', 'Itamarati', 'Caravelas', 'Da Barra', 'Guarani'],
    precos: {}
  },
  { id: 'macarrao', categoria: 'Mercearia', nome: 'Macarrão Espaguete 500g', marcas: ['Barilla', 'Galo', 'Vilma', 'Renata', 'Adria', 'Piraquê'],
    precos: {}
  },
  { id: 'molho', categoria: 'Mercearia', nome: 'Molho de Tomate 300g', marcas: ['Heinz', 'Fugini', 'Quero'],
    precos: {}
  },
  { id: 'leite', categoria: 'Laticínios', nome: 'Leite Integral 1L', marcas: ['Itambé', 'Piracanjuba', 'Italac', 'Ninho', 'Elegê', 'Parmalat', 'Jussara'],
    precos: {}
  },
  { id: 'manteiga', categoria: 'Laticínios', nome: 'Manteiga c/ Sal 200g', marcas: ['Itambé', 'Aviação', 'Piracanjuba'],
    precos: {}
  },
  { id: 'ovos', categoria: 'Laticínios', nome: 'Ovos Brancos 20un', marcas: ['Mantiqueira', 'Granja DF', 'Katayama'],
    precos: {}
  },
  { id: 'frango', categoria: 'Carnes', nome: 'Peito de Frango 1kg', marcas: ['Sadia', 'Seara', 'Perdigão', 'Copacol', 'Aurora', 'Friboi'],
    precos: {}
  },
  { id: 'bife_bovino', categoria: 'Carnes', nome: 'Coxão Mole / Patinho 1kg', marcas: ['Friboi', 'Swift', 'Minerva', 'Mataboi', 'Açougue Local'], precos: {}
  },
  { id: 'batata', categoria: 'Hortifrúti', nome: 'Batata Inglesa 1kg', marcas: ['Comum', 'Lavada', 'Especial'],
    precos: {}
  },
  { id: 'banana', categoria: 'Hortifrúti', nome: 'Banana Prata 1kg', marcas: ['Padrão', 'Selecionada'],
    precos: {}
  },
  { id: 'refri', categoria: 'Bebidas', nome: 'Refrigerante Cola 2L', marcas: ['Coca-Cola', 'Pepsi', 'Guaraná Antarctica', 'Fanta', 'Sprite', 'Kuat'],
    precos: {}
  },
  { id: 'sabao', categoria: 'Limpeza', nome: 'Sabão em Pó 1,6kg', marcas: ['Omo', 'Brilhante', 'Tixan Ypê', 'Ariel', 'Surf', 'Urca'],
    precos: {}
  },
  { id: 'detergente', categoria: 'Limpeza', nome: 'Detergente Líquido 500ml', marcas: ['Ypê', 'Limpol', 'Minuano', 'Brilux', 'Odd'],
    precos: {}
  },
  { id: 'agua_sanitaria', categoria: 'Limpeza', nome: 'Água Sanitária 2L', marcas: ['Qboa', 'Ypê', 'Candura'],
    precos: {}
  },
  { id: 'papel', categoria: 'Higiene', nome: 'Papel Higiênico 12un', marcas: ['Neve', 'Personal', 'Fofinho', 'Dualette', 'Sublime', 'Scott'],
    precos: {}
  },
  { id: 'creme_dental', categoria: 'Higiene', nome: 'Creme Dental 90g', marcas: ['Colgate', 'Sorriso', 'Oral-B', 'Close-Up', 'Sensodyne'],
    precos: {}
  }
];
const _mkAll = Object.keys(CATALOGO[0].precos);
const _addCat = (id, categoria, nome, marcas) => { CATALOGO.push({ id, categoria, nome, marcas, precos: {} }); };
_addCat('leite_zero', 'Laticínios', 'Leite Zero Lactose 1L', ['Piracanjuba', 'Itambé', 'Parmalat', 'Ninho', 'Italac'], 6.29, 'Piracanjuba');
_addCat('leite_desnatado', 'Laticínios', 'Leite Desnatado 1L', ['Piracanjuba', 'Itambé', 'Italac', 'Parmalat'], 4.99, 'Piracanjuba');
_addCat('queijo_mussarela', 'Laticínios', 'Queijo Muçarela 500g', ['Piracanjuba', 'Itambé', 'Presidente', 'Tirolez'], 21.90, 'Piracanjuba');
_addCat('pao_forma', 'Mercearia', 'Pão de Forma 500g', ['Pullman', 'Wickbold', 'Seven Boys', 'Visconti'], 7.49, 'Pullman');
_addCat('tomate', 'Hortifrúti', 'Tomate 1kg', ['Hortifrúti DF', 'Selecionado'], 6.99, 'Hortifrúti DF');
_addCat('cebola', 'Hortifrúti', 'Cebola 1kg', ['Hortifrúti DF', 'Selecionada'], 4.79, 'Hortifrúti DF');
_addCat('feijao_preto', 'Mercearia', 'Feijão Preto 1kg', ['Camil', 'Kicaldo', 'Tio João', 'Cristal'], 7.29, 'Kicaldo');
_addCat('flocao', 'Mercearia', 'Flocão de Milho 400g', ['Dia a Dia', 'Maratá', 'Sinhá'], 2.49, 'Dia a Dia');
_addCat('pringles', 'Mercearia', 'Batata Pringles 109g', ['Pringles'], 13.90, 'Pringles');
_addCat('parmesao', 'Laticínios', 'Queijo Parmesão Ralado 50g', ['Vigor', 'Presidente', 'Itambé'], 7.49, 'Vigor');
_addCat('piramutaba', 'Carnes', 'Posta de Piramutaba 1kg', ['Congelada'], 22.90, 'Congelada');
_addCat('linguica', 'Carnes', 'Linguiça Mista 700g', ['Perdigão', 'Sadia', 'Seara'], 17.90, 'Perdigão');
_addCat('sabonete', 'Higiene', 'Sabonete 90g', ['Dove', 'Lux', 'Protex', 'Nivea'], 2.89, 'Protex');
_addCat('oleo_canola', 'Mercearia', 'Óleo de Canola 900ml', ['Liza', 'Soya', 'Vitaliv', 'Purilev']);
_addCat('oleo_girassol', 'Mercearia', 'Óleo de Girassol 900ml', ['Liza', 'Soya', 'Vitaliv']);
_addCat('azeite', 'Mercearia', 'Azeite Extra Virgem 500ml', ['Gallo', 'Andorinha', 'Borges', 'Carbonell']);
_addCat('requeijao', 'Laticínios', 'Requeijão Cremoso 200g', ['Vigor', 'Itambé', 'Piracanjuba', 'Crioulo']);
_addCat('iogurte_natural', 'Laticínios', 'Iogurte Natural 170g', ['Itambé', 'Nestlé', 'Vigor', 'Danone']);

const RAS_DF = {
  'Ceilândia': ['Assaí Atacadista', 'Atacadão', 'Atacadão Dia a Dia', 'Tatico', 'Super Veneza', 'Fort Atacadista'],
  'Taguatinga': ['Assaí Atacadista', 'Atacadão', 'Atacadão Dia a Dia', 'Tatico', 'Dona de Casa'],
  'Samambaia': ['Atacadão', 'Atacadão Dia a Dia', 'Tatico', 'Ultrabox'],
  'Recanto das Emas': ['Atacadão Dia a Dia', 'Tatico', 'Ultrabox'],
  'Águas Claras': ['Atacadão', 'Dona de Casa', 'Ultrabox'],
  'Guará': ['Assaí Atacadista', 'Atacadão Dia a Dia', 'Dona de Casa'],
  'Gama': ['Assaí Atacadista', 'Atacadão', 'Atacadão Dia a Dia'],
  'Sobradinho': ['Atacadão', 'Atacadão Dia a Dia', 'Dona de Casa'],
  'Plano Piloto': ['Assaí Atacadista', 'Dona de Casa', 'Ultrabox']
};







