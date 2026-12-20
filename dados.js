const CATALOGO = [
  { id: 'arroz', categoria: 'Mercearia', nome: 'Arroz Branco 5kg', marcas: ['Tio João', 'Camil', 'Cristal', 'Paiol', 'Urbano', 'Prato Fino', 'Namorado'],
    precos: {
      'Assaí Atacadista': { 'Tio João': 27.90, 'Prato Fino': 29.40, 'Urbano': 25.40, 'Paiol': 24.70, 'Namorado': 26.00, 'Camil': 25.50, 'Cristal': 21.90, promo: ['Cristal'] },
      'Atacadão': { 'Tio João': 26.80, 'Prato Fino': 28.30, 'Urbano': 24.30, 'Paiol': 23.60, 'Namorado': 24.90, 'Camil': 24.90, 'Cristal': 22.40, promo: ['Tio João', 'Camil'] },
      'Atacadão Dia a Dia': { 'Tio João': 26.49, 'Prato Fino': 27.99, 'Urbano': 23.99, 'Paiol': 23.29, 'Namorado': 24.59, 'Camil': 24.50, 'Cristal': 21.49, promo: ['Cristal', 'Camil'] },
      'Tatico': { 'Tio João': 28.90, 'Prato Fino': 30.40, 'Urbano': 26.40, 'Paiol': 25.70, 'Namorado': 27.00, 'Camil': 26.90, 'Cristal': 20.99, promo: ['Cristal'] },
      'Ultrabox': { 'Tio João': 27.50, 'Prato Fino': 29.00, 'Urbano': 25.00, 'Paiol': 24.30, 'Namorado': 25.60, 'Camil': 25.90, 'Cristal': 22.10, promo: [] },
      'Dona de Casa': { 'Tio João': 29.50, 'Prato Fino': 31.00, 'Urbano': 27.00, 'Paiol': 26.30, 'Namorado': 27.60, 'Camil': 27.20, 'Cristal': 23.50, promo: [] },
      'Super Veneza': { 'Tio João': 29.50, 'Prato Fino': 31.00, 'Urbano': 27.00, 'Paiol': 26.30, 'Namorado': 27.60, 'Camil': 27.20, 'Cristal': 23.50, promo: [] },
      'Fort Atacadista': { 'Tio João': 29.50, 'Prato Fino': 31.00, 'Urbano': 27.00, 'Paiol': 26.30, 'Namorado': 27.60, 'Camil': 27.20, 'Cristal': 23.50, promo: [] }
    }
  },
  { id: 'feijao', categoria: 'Mercearia', nome: 'Feijão Carioca 1kg', marcas: ['Kicaldo', 'Camil', 'Broto Legal', 'Tio Jorge', 'Caldo Bom', 'Namorado'],
    precos: {
      'Assaí Atacadista': { 'Kicaldo': 6.49, 'Caldo Bom': 6.69, 'Tio Jorge': 6.89, 'Namorado': 7.09, 'Camil': 7.20, 'Broto Legal': 7.80, promo: ['Kicaldo'] },
      'Atacadão': { 'Kicaldo': 6.79, 'Caldo Bom': 6.99, 'Tio Jorge': 7.19, 'Namorado': 7.39, 'Camil': 6.99, 'Broto Legal': 7.50, promo: [] },
      'Atacadão Dia a Dia': { 'Kicaldo': 6.29, 'Caldo Bom': 6.49, 'Tio Jorge': 6.69, 'Namorado': 6.89, 'Camil': 6.89, 'Broto Legal': 7.40, promo: ['Kicaldo'] },
      'Tatico': { 'Kicaldo': 5.99, 'Caldo Bom': 6.19, 'Tio Jorge': 6.39, 'Namorado': 6.59, 'Camil': 7.40, 'Broto Legal': 7.90, promo: ['Kicaldo'] },
      'Ultrabox': { 'Kicaldo': 6.59, 'Caldo Bom': 6.79, 'Tio Jorge': 6.99, 'Namorado': 7.19, 'Camil': 7.10, 'Broto Legal': 7.60, promo: [] },
      'Dona de Casa': { 'Kicaldo': 7.10, 'Caldo Bom': 7.30, 'Tio Jorge': 7.50, 'Namorado': 7.70, 'Camil': 6.89, 'Broto Legal': 7.99, promo: ['Camil'] },
      'Super Veneza': { 'Kicaldo': 7.10, 'Caldo Bom': 7.30, 'Tio Jorge': 7.50, 'Namorado': 7.70, 'Camil': 6.89, 'Broto Legal': 7.99, promo: [] },
      'Fort Atacadista': { 'Kicaldo': 7.10, 'Caldo Bom': 7.30, 'Tio Jorge': 7.50, 'Namorado': 7.70, 'Camil': 6.89, 'Broto Legal': 7.99, promo: [] }
    }
  },
  { id: 'oleo', categoria: 'Mercearia', nome: 'Óleo de Soja 900ml', marcas: ['Soya', 'Liza', 'Concordia', 'Vila Velha', 'Cocamar'],
    precos: {
      'Assaí Atacadista': { 'Soya': 6.49, 'Vila Velha': 6.39, 'Cocamar': 6.59, 'Liza': 6.79, 'Concordia': 6.19, promo: ['Concordia'] },
      'Atacadão': { 'Soya': 6.39, 'Vila Velha': 6.29, 'Cocamar': 6.49, 'Liza': 6.69, 'Concordia': 6.29, promo: ['Soya'] },
      'Atacadão Dia a Dia': { 'Soya': 6.29, 'Vila Velha': 6.19, 'Cocamar': 6.39, 'Liza': 6.59, 'Concordia': 5.99, promo: ['Concordia'] },
      'Tatico': { 'Soya': 6.59, 'Vila Velha': 6.49, 'Cocamar': 6.69, 'Liza': 6.89, 'Concordia': 6.15, promo: [] },
      'Ultrabox': { 'Soya': 6.45, 'Vila Velha': 6.35, 'Cocamar': 6.55, 'Liza': 6.75, 'Concordia': 6.25, promo: [] },
      'Dona de Casa': { 'Soya': 6.99, 'Vila Velha': 6.89, 'Cocamar': 7.09, 'Liza': 7.19, 'Concordia': 6.69, promo: [] },
      'Super Veneza': { 'Soya': 6.99, 'Vila Velha': 6.89, 'Cocamar': 7.09, 'Liza': 7.19, 'Concordia': 6.69, promo: [] },
      'Fort Atacadista': { 'Soya': 6.99, 'Vila Velha': 6.89, 'Cocamar': 7.09, 'Liza': 7.19, 'Concordia': 6.69, promo: [] }
    }
  },
  { id: 'cafe', categoria: 'Mercearia', nome: 'Café Torrado 500g', marcas: ['Pilão', 'Melitta', '3 Corações', 'Café do Sítio', 'Caboclo', 'Utam', 'Santa Clara', 'Baggio'],
    precos: {
      'Assaí Atacadista': { 'Pilão': 17.90, 'Melitta': 18.20, '3 Corações': 16.90, 'Café do Sítio': 15.90, 'Caboclo': 15.40, 'Santa Clara': 16.50, 'Utam': 16.20, 'Baggio': 24.90, promo: ['3 Corações', 'Café do Sítio', 'Caboclo', 'Utam', 'Santa Clara', 'Baggio'] },
      'Atacadão': { 'Pilão': 16.49, 'Melitta': 17.50, '3 Corações': 17.20, 'Café do Sítio': 15.90, 'Caboclo': 15.40, 'Santa Clara': 16.50, 'Utam': 16.20, 'Baggio': 24.90, promo: ['Pilão'] },
      'Atacadão Dia a Dia': { 'Pilão': 16.90, 'Melitta': 17.10, '3 Corações': 16.49, 'Café do Sítio': 15.90, 'Caboclo': 15.40, 'Santa Clara': 16.50, 'Utam': 16.20, 'Baggio': 24.90, promo: ['3 Corações', 'Café do Sítio', 'Caboclo', 'Utam', 'Santa Clara', 'Baggio'] },
      'Tatico': { 'Pilão': 18.50, 'Melitta': 16.80, '3 Corações': 17.90, 'Café do Sítio': 15.90, 'Caboclo': 15.40, 'Santa Clara': 16.50, 'Utam': 16.20, 'Baggio': 24.90, promo: ['Melitta'] },
      'Ultrabox': { 'Pilão': 17.40, 'Melitta': 17.80, '3 Corações': 16.99, 'Café do Sítio': 15.90, 'Caboclo': 15.40, 'Santa Clara': 16.50, 'Utam': 16.20, 'Baggio': 24.90, promo: [] },
      'Dona de Casa': { 'Pilão': 18.90, 'Melitta': 18.90, '3 Corações': 16.49, 'Café do Sítio': 15.90, 'Caboclo': 15.40, 'Santa Clara': 16.50, 'Utam': 16.20, 'Baggio': 24.90, promo: ['3 Corações', 'Café do Sítio', 'Caboclo', 'Utam', 'Santa Clara', 'Baggio'] },
      'Super Veneza': { 'Pilão': 18.90, 'Melitta': 18.90, '3 Corações': 16.49, 'Café do Sítio': 15.90, 'Caboclo': 15.40, 'Santa Clara': 16.50, 'Utam': 16.20, 'Baggio': 24.90, promo: [] },
      'Fort Atacadista': { 'Pilão': 18.90, 'Melitta': 18.90, '3 Corações': 16.49, 'Café do Sítio': 15.90, 'Caboclo': 15.40, 'Santa Clara': 16.50, 'Utam': 16.20, 'Baggio': 24.90, promo: [] }
    }
  },
  { id: 'acucar', categoria: 'Mercearia', nome: 'Açúcar Cristal 5kg', marcas: ['União', 'Cristal', 'Itamarati', 'Caravelas', 'Da Barra', 'Guarani'],
    precos: {
      'Assaí Atacadista': { 'União': 19.90, 'Da Barra': 19.00, 'Caravelas': 18.70, 'Guarani': 18.90, 'Cristal': 17.90, 'Itamarati': 17.49, promo: ['Itamarati'] },
      'Atacadão': { 'União': 19.49, 'Da Barra': 18.59, 'Caravelas': 18.29, 'Guarani': 18.49, 'Cristal': 17.50, 'Itamarati': 17.80, promo: ['Cristal'] },
      'Atacadão Dia a Dia': { 'União': 18.99, 'Da Barra': 18.09, 'Caravelas': 17.79, 'Guarani': 17.99, 'Cristal': 17.29, 'Itamarati': 17.19, promo: ['Itamarati'] },
      'Tatico': { 'União': 20.50, 'Da Barra': 19.60, 'Caravelas': 19.30, 'Guarani': 19.50, 'Cristal': 18.20, 'Itamarati': 16.99, promo: ['Itamarati'] },
      'Ultrabox': { 'União': 19.80, 'Da Barra': 18.90, 'Caravelas': 18.60, 'Guarani': 18.80, 'Cristal': 17.99, 'Itamarati': 17.60, promo: [] },
      'Dona de Casa': { 'União': 21.50, 'Da Barra': 20.60, 'Caravelas': 20.30, 'Guarani': 20.50, 'Cristal': 19.20, 'Itamarati': 18.90, promo: [] },
      'Super Veneza': { 'União': 21.50, 'Da Barra': 20.60, 'Caravelas': 20.30, 'Guarani': 20.50, 'Cristal': 19.20, 'Itamarati': 18.90, promo: [] },
      'Fort Atacadista': { 'União': 21.50, 'Da Barra': 20.60, 'Caravelas': 20.30, 'Guarani': 20.50, 'Cristal': 19.20, 'Itamarati': 18.90, promo: [] }
    }
  },
  { id: 'macarrao', categoria: 'Mercearia', nome: 'Macarrão Espaguete 500g', marcas: ['Barilla', 'Galo', 'Vilma', 'Renata', 'Adria', 'Piraquê'],
    precos: {
      'Assaí Atacadista': { 'Barilla': 5.49, 'Piraquê': 4.29, 'Adria': 3.89, 'Renata': 3.99, 'Galo': 3.79, 'Vilma': 3.49, promo: ['Vilma'] },
      'Atacadão': { 'Barilla': 5.29, 'Piraquê': 4.09, 'Adria': 3.69, 'Renata': 3.79, 'Galo': 3.69, 'Vilma': 3.59, promo: ['Galo'] },
      'Atacadão Dia a Dia': { 'Barilla': 5.19, 'Piraquê': 3.99, 'Adria': 3.59, 'Renata': 3.69, 'Galo': 3.49, 'Vilma': 3.29, promo: ['Vilma'] },
      'Tatico': { 'Barilla': 5.79, 'Piraquê': 4.59, 'Adria': 4.19, 'Renata': 4.29, 'Galo': 3.89, 'Vilma': 3.39, promo: [] },
      'Ultrabox': { 'Barilla': 5.39, 'Piraquê': 4.19, 'Adria': 3.79, 'Renata': 3.89, 'Galo': 3.75, 'Vilma': 3.55, promo: [] },
      'Dona de Casa': { 'Barilla': 5.99, 'Piraquê': 4.79, 'Adria': 4.39, 'Renata': 4.49, 'Galo': 4.19, 'Vilma': 3.89, promo: [] },
      'Super Veneza': { 'Barilla': 5.99, 'Piraquê': 4.79, 'Adria': 4.39, 'Renata': 4.49, 'Galo': 4.19, 'Vilma': 3.89, promo: [] },
      'Fort Atacadista': { 'Barilla': 5.99, 'Piraquê': 4.79, 'Adria': 4.39, 'Renata': 4.49, 'Galo': 4.19, 'Vilma': 3.89, promo: [] }
    }
  },
  { id: 'molho', categoria: 'Mercearia', nome: 'Molho de Tomate 300g', marcas: ['Heinz', 'Fugini', 'Quero'],
    precos: {
      'Assaí Atacadista': { 'Heinz': 2.79, 'Fugini': 1.89, 'Quero': 1.79, promo: ['Quero'] },
      'Atacadão': { 'Heinz': 2.69, 'Fugini': 1.79, 'Quero': 1.85, promo: ['Fugini'] },
      'Atacadão Dia a Dia': { 'Heinz': 2.59, 'Fugini': 1.69, 'Quero': 1.65, promo: ['Quero', 'Fugini'] },
      'Tatico': { 'Heinz': 2.89, 'Fugini': 1.95, 'Quero': 1.75, promo: [] },
      'Ultrabox': { 'Heinz': 2.75, 'Fugini': 1.85, 'Quero': 1.80, promo: [] },
      'Dona de Casa': { 'Heinz': 3.19, 'Fugini': 2.19, 'Quero': 2.09, promo: [] },
      'Super Veneza': { 'Heinz': 3.19, 'Fugini': 2.19, 'Quero': 2.09, promo: [] },
      'Fort Atacadista': { 'Heinz': 3.19, 'Fugini': 2.19, 'Quero': 2.09, promo: [] }
    }
  },
  { id: 'leite', categoria: 'Laticínios', nome: 'Leite Integral 1L', marcas: ['Itambé', 'Piracanjuba', 'Italac', 'Ninho', 'Elegê', 'Parmalat', 'Jussara'],
    precos: {
      'Assaí Atacadista': { 'Itambé': 4.69, 'Piracanjuba': 4.59, 'Italac': 4.19, 'Jussara': 4.29, 'Ninho': 5.59, 'Elegê': 4.39, 'Parmalat': 4.89, promo: ['Italac'] },
      'Atacadão': { 'Itambé': 4.49, 'Piracanjuba': 4.39, 'Italac': 4.29, 'Jussara': 4.39, 'Ninho': 5.69, 'Elegê': 4.49, 'Parmalat': 4.99, promo: ['Piracanjuba'] },
      'Atacadão Dia a Dia': { 'Itambé': 4.55, 'Piracanjuba': 4.45, 'Italac': 4.09, 'Jussara': 4.19, 'Ninho': 5.49, 'Elegê': 4.29, 'Parmalat': 4.79, promo: ['Italac'] },
      'Tatico': { 'Itambé': 4.89, 'Piracanjuba': 4.79, 'Italac': 3.99, 'Jussara': 4.09, 'Ninho': 5.39, 'Elegê': 4.19, 'Parmalat': 4.69, promo: ['Italac'] },
      'Ultrabox': { 'Itambé': 4.65, 'Piracanjuba': 4.50, 'Italac': 4.25, 'Jussara': 4.35, 'Ninho': 5.65, 'Elegê': 4.45, 'Parmalat': 4.95, promo: [] },
      'Dona de Casa': { 'Itambé': 4.99, 'Piracanjuba': 4.69, 'Italac': 4.49, 'Jussara': 4.59, 'Ninho': 5.89, 'Elegê': 4.69, 'Parmalat': 5.19, promo: [] },
      'Super Veneza': { 'Itambé': 4.99, 'Piracanjuba': 4.69, 'Italac': 4.49, 'Jussara': 4.59, 'Ninho': 5.89, 'Elegê': 4.69, 'Parmalat': 5.19, promo: [] },
      'Fort Atacadista': { 'Itambé': 4.99, 'Piracanjuba': 4.69, 'Italac': 4.49, 'Jussara': 4.59, 'Ninho': 5.89, 'Elegê': 4.69, 'Parmalat': 5.19, promo: [] }
    }
  },
  { id: 'manteiga', categoria: 'Laticínios', nome: 'Manteiga c/ Sal 200g', marcas: ['Itambé', 'Aviação', 'Piracanjuba'],
    precos: {
      'Assaí Atacadista': { 'Itambé': 9.90, 'Aviação': 11.90, 'Piracanjuba': 9.49, promo: ['Piracanjuba'] },
      'Atacadão': { 'Itambé': 9.79, 'Aviação': 11.49, 'Piracanjuba': 9.69, promo: ['Itambé'] },
      'Atacadão Dia a Dia': { 'Itambé': 9.49, 'Aviação': 11.29, 'Piracanjuba': 9.29, promo: ['Piracanjuba'] },
      'Tatico': { 'Itambé': 10.20, 'Aviação': 12.20, 'Piracanjuba': 9.89, promo: [] },
      'Ultrabox': { 'Itambé': 9.85, 'Aviação': 11.79, 'Piracanjuba': 9.59, promo: [] },
      'Dona de Casa': { 'Itambé': 10.90, 'Aviação': 12.90, 'Piracanjuba': 10.49, promo: [] },
      'Super Veneza': { 'Itambé': 10.90, 'Aviação': 12.90, 'Piracanjuba': 10.49, promo: [] },
      'Fort Atacadista': { 'Itambé': 10.90, 'Aviação': 12.90, 'Piracanjuba': 10.49, promo: [] }
    }
  },
  { id: 'ovos', categoria: 'Laticínios', nome: 'Ovos Brancos 20un', marcas: ['Mantiqueira', 'Granja DF', 'Katayama'],
    precos: {
      'Assaí Atacadista': { 'Mantiqueira': 14.90, 'Granja DF': 13.49, 'Katayama': 14.20, promo: ['Granja DF'] },
      'Atacadão': { 'Mantiqueira': 14.50, 'Granja DF': 13.79, 'Katayama': 13.99, promo: [] },
      'Atacadão Dia a Dia': { 'Mantiqueira': 14.29, 'Granja DF': 12.99, 'Katayama': 13.79, promo: ['Granja DF'] },
      'Tatico': { 'Mantiqueira': 15.20, 'Granja DF': 12.89, 'Katayama': 14.50, promo: ['Granja DF'] },
      'Ultrabox': { 'Mantiqueira': 14.79, 'Granja DF': 13.59, 'Katayama': 14.10, promo: [] },
      'Dona de Casa': { 'Mantiqueira': 15.90, 'Granja DF': 14.49, 'Katayama': 15.20, promo: [] },
      'Super Veneza': { 'Mantiqueira': 15.90, 'Granja DF': 14.49, 'Katayama': 15.20, promo: [] },
      'Fort Atacadista': { 'Mantiqueira': 15.90, 'Granja DF': 14.49, 'Katayama': 15.20, promo: [] }
    }
  },
  { id: 'frango', categoria: 'Carnes', nome: 'Peito de Frango 1kg', marcas: ['Sadia', 'Seara', 'Perdigão', 'Copacol', 'Aurora', 'Friboi'],
    precos: {
      'Assaí Atacadista': { 'Sadia': 16.90, 'Aurora': 16.60, 'Copacol': 16.40, 'Friboi': 17.30, 'Marfrig': 17.50, 'Minerva': 16.90, 'Mataboi': 16.70, 'Seara': 16.49, 'Perdigão': 15.90, promo: ['Perdigão'] },
      'Atacadão': { 'Sadia': 17.20, 'Aurora': 16.90, 'Copacol': 16.70, 'Friboi': 17.60, 'Marfrig': 17.80, 'Minerva': 17.20, 'Mataboi': 17.00, 'Seara': 15.99, 'Perdigão': 16.20, promo: ['Seara'] },
      'Atacadão Dia a Dia': { 'Sadia': 16.50, 'Aurora': 16.20, 'Copacol': 16.00, 'Friboi': 16.90, 'Marfrig': 17.10, 'Minerva': 16.50, 'Mataboi': 16.30, 'Seara': 15.89, 'Perdigão': 15.49, promo: ['Perdigão'] },
      'Tatico': { 'Sadia': 17.90, 'Aurora': 17.60, 'Copacol': 17.40, 'Friboi': 18.30, 'Marfrig': 18.50, 'Minerva': 17.90, 'Mataboi': 17.70, 'Seara': 16.90, 'Perdigão': 15.79, promo: [] },
      'Ultrabox': { 'Sadia': 16.80, 'Aurora': 16.50, 'Copacol': 16.30, 'Friboi': 17.20, 'Marfrig': 17.40, 'Minerva': 16.80, 'Mataboi': 16.60, 'Seara': 16.30, 'Perdigão': 15.99, promo: [] },
      'Dona de Casa': { 'Sadia': 18.90, 'Aurora': 18.60, 'Copacol': 18.40, 'Friboi': 19.30, 'Marfrig': 19.50, 'Minerva': 18.90, 'Mataboi': 18.70, 'Seara': 17.90, 'Perdigão': 17.40, promo: [] },
      'Super Veneza': { 'Sadia': 18.90, 'Aurora': 18.60, 'Copacol': 18.40, 'Friboi': 19.30, 'Marfrig': 19.50, 'Minerva': 18.90, 'Mataboi': 18.70, 'Seara': 17.90, 'Perdigão': 17.40, promo: [] },
      'Fort Atacadista': { 'Sadia': 18.90, 'Aurora': 18.60, 'Copacol': 18.40, 'Friboi': 19.30, 'Marfrig': 19.50, 'Minerva': 18.90, 'Mataboi': 18.70, 'Seara': 17.90, 'Perdigão': 17.40, promo: [] }
    }
  },
  { id: 'bife_bovino', categoria: 'Carnes', nome: 'Coxão Mole / Patinho 1kg', marcas: ['Friboi', 'Swift', 'Minerva', 'Mataboi', 'Açougue Local'], precos: { 'Assaí Atacadista': { 'Friboi': 38.90, 'Swift': 37.90, 'Minerva': 36.90, 'Mataboi': 36.50, 'Açougue Local': 35.90, promo: ['Açougue Local'] }, 'Atacadão': { 'Friboi': 39.50, 'Swift': 38.50, 'Minerva': 37.50, 'Mataboi': 37.00, 'Açougue Local': 36.40, promo: [] }, 'Atacadão Dia a Dia': { 'Friboi': 37.90, 'Swift': 36.90, 'Minerva': 35.90, 'Mataboi': 35.50, 'Açougue Local': 34.90, promo: ['Minerva'] }, 'Tatico': { 'Friboi': 39.90, 'Swift': 38.90, 'Minerva': 37.90, 'Mataboi': 37.40, 'Açougue Local': 35.50, promo: [] }, 'Super Veneza': { 'Friboi': 40.90, 'Swift': 39.90, 'Minerva': 38.90, 'Mataboi': 38.40, 'Açougue Local': 36.90, promo: [] }, 'Fort Atacadista': { 'Friboi': 38.50, 'Swift': 37.50, 'Minerva': 36.50, 'Mataboi': 36.10, 'Açougue Local': 35.20, promo: [] } } },
  { id: 'costela_bovina', categoria: 'Carnes', nome: 'Costela Bovina Minga 1kg', marcas: ['Friboi', 'Swift', 'Minerva', 'Mataboi', 'Açougue Local'], precos: { 'Assaí Atacadista': { 'Friboi': 23.90, 'Swift': 22.90, 'Minerva': 21.90, 'Mataboi': 21.50, 'Açougue Local': 20.90, promo: [] }, 'Atacadão': { 'Friboi': 24.50, 'Swift': 23.50, 'Minerva': 22.50, 'Mataboi': 22.00, 'Açougue Local': 21.40, promo: [] }, 'Atacadão Dia a Dia': { 'Friboi': 22.90, 'Swift': 21.90, 'Minerva': 20.90, 'Mataboi': 20.50, 'Açougue Local': 19.90, promo: ['Açougue Local'] }, 'Tatico': { 'Friboi': 24.90, 'Swift': 23.90, 'Minerva': 22.90, 'Mataboi': 22.40, 'Açougue Local': 20.50, promo: [] }, 'Super Veneza': { 'Friboi': 25.50, 'Swift': 24.50, 'Minerva': 23.50, 'Mataboi': 23.00, 'Açougue Local': 21.90, promo: [] }, 'Fort Atacadista': { 'Friboi': 23.50, 'Swift': 22.50, 'Minerva': 21.50, 'Mataboi': 21.10, 'Açougue Local': 20.40, promo: [] } } },
  { id: 'carne_moida', categoria: 'Carnes', nome: 'Carne Moída Acém 1kg', marcas: ['Friboi', 'Swift', 'Açougue Local', 'Minerva', 'Mataboi', 'Marfrig'],
    precos: {
      'Assaí Atacadista': { 'Friboi': 28.90, 'Marfrig': 29.10, 'Minerva': 28.50, 'Mataboi': 28.30, 'Swift': 27.90, 'Açougue Local': 25.90, promo: ['Açougue Local'] },
      'Atacadão': { 'Friboi': 28.49, 'Marfrig': 28.69, 'Minerva': 28.09, 'Mataboi': 27.89, 'Swift': 27.49, 'Açougue Local': 26.40, promo: ['Swift'] },
      'Atacadão Dia a Dia': { 'Friboi': 27.90, 'Marfrig': 28.10, 'Minerva': 27.50, 'Mataboi': 27.30, 'Swift': 26.90, 'Açougue Local': 24.99, promo: ['Açougue Local'] },
      'Tatico': { 'Friboi': 29.50, 'Marfrig': 29.70, 'Minerva': 29.10, 'Mataboi': 28.90, 'Swift': 28.50, 'Açougue Local': 24.49, promo: ['Açougue Local'] },
      'Ultrabox': { 'Friboi': 28.70, 'Marfrig': 28.90, 'Minerva': 28.30, 'Mataboi': 28.10, 'Swift': 27.80, 'Açougue Local': 25.80, promo: [] },
      'Dona de Casa': { 'Friboi': 31.90, 'Marfrig': 32.10, 'Minerva': 31.50, 'Mataboi': 31.30, 'Swift': 30.90, 'Açougue Local': 27.90, promo: [] },
      'Super Veneza': { 'Friboi': 31.90, 'Marfrig': 32.10, 'Minerva': 31.50, 'Mataboi': 31.30, 'Swift': 30.90, 'Açougue Local': 27.90, promo: [] },
      'Fort Atacadista': { 'Friboi': 31.90, 'Marfrig': 32.10, 'Minerva': 31.50, 'Mataboi': 31.30, 'Swift': 30.90, 'Açougue Local': 27.90, promo: [] }
    }
  },
  { id: 'batata', categoria: 'Hortifrúti', nome: 'Batata Inglesa 1kg', marcas: ['Comum', 'Lavada', 'Especial'],
    precos: {
      'Assaí Atacadista': { 'Comum': 4.49, 'Lavada': 4.99, 'Especial': 5.49, promo: ['Comum'] },
      'Atacadão': { 'Comum': 4.39, 'Lavada': 4.89, 'Especial': 5.39, promo: [] },
      'Atacadão Dia a Dia': { 'Comum': 3.99, 'Lavada': 4.49, 'Especial': 4.99, promo: ['Comum'] },
      'Tatico': { 'Comum': 3.79, 'Lavada': 4.29, 'Especial': 4.89, promo: ['Comum'] },
      'Ultrabox': { 'Comum': 4.29, 'Lavada': 4.79, 'Especial': 5.29, promo: [] },
      'Dona de Casa': { 'Comum': 4.99, 'Lavada': 5.49, 'Especial': 5.99, promo: [] },
      'Super Veneza': { 'Comum': 4.99, 'Lavada': 5.49, 'Especial': 5.99, promo: [] },
      'Fort Atacadista': { 'Comum': 4.99, 'Lavada': 5.49, 'Especial': 5.99, promo: [] }
    }
  },
  { id: 'banana', categoria: 'Hortifrúti', nome: 'Banana Prata 1kg', marcas: ['Padrão', 'Selecionada'],
    precos: {
      'Assaí Atacadista': { 'Padrão': 5.49, 'Selecionada': 6.49, promo: [] },
      'Atacadão': { 'Padrão': 5.29, 'Selecionada': 6.29, promo: [] },
      'Atacadão Dia a Dia': { 'Padrão': 4.79, 'Selecionada': 5.79, promo: ['Padrão'] },
      'Tatico': { 'Padrão': 4.49, 'Selecionada': 5.49, promo: ['Padrão'] },
      'Ultrabox': { 'Padrão': 5.19, 'Selecionada': 6.19, promo: [] },
      'Dona de Casa': { 'Padrão': 5.99, 'Selecionada': 6.99, promo: [] },
      'Super Veneza': { 'Padrão': 5.99, 'Selecionada': 6.99, promo: [] },
      'Fort Atacadista': { 'Padrão': 5.99, 'Selecionada': 6.99, promo: [] }
    }
  },
  { id: 'refri', categoria: 'Bebidas', nome: 'Refrigerante Cola 2L', marcas: ['Coca-Cola', 'Pepsi', 'Guaraná Antarctica', 'Fanta', 'Sprite', 'Kuat'],
    precos: {
      'Assaí Atacadista': { 'Coca-Cola': 8.99, 'Fanta': 8.19, 'Sprite': 8.29, 'Kuat': 7.19, 'Pepsi': 7.49, 'Guaraná Antarctica': 7.79, promo: ['Pepsi'] },
      'Atacadão': { 'Coca-Cola': 8.79, 'Fanta': 7.99, 'Sprite': 8.09, 'Kuat': 6.99, 'Pepsi': 7.29, 'Guaraná Antarctica': 7.59, promo: ['Pepsi'] },
      'Atacadão Dia a Dia': { 'Coca-Cola': 8.69, 'Fanta': 7.89, 'Sprite': 7.99, 'Kuat': 6.89, 'Pepsi': 7.19, 'Guaraná Antarctica': 7.49, promo: ['Coca-Cola'] },
      'Tatico': { 'Coca-Cola': 9.19, 'Fanta': 8.39, 'Sprite': 8.49, 'Kuat': 7.39, 'Pepsi': 7.59, 'Guaraná Antarctica': 7.89, promo: [] },
      'Ultrabox': { 'Coca-Cola': 8.89, 'Fanta': 8.09, 'Sprite': 8.19, 'Kuat': 7.09, 'Pepsi': 7.39, 'Guaraná Antarctica': 7.69, promo: [] },
      'Dona de Casa': { 'Coca-Cola': 9.79, 'Fanta': 8.99, 'Sprite': 9.09, 'Kuat': 7.99, 'Pepsi': 8.19, 'Guaraná Antarctica': 8.49, promo: [] },
      'Super Veneza': { 'Coca-Cola': 9.79, 'Fanta': 8.99, 'Sprite': 9.09, 'Kuat': 7.99, 'Pepsi': 8.19, 'Guaraná Antarctica': 8.49, promo: [] },
      'Fort Atacadista': { 'Coca-Cola': 9.79, 'Fanta': 8.99, 'Sprite': 9.09, 'Kuat': 7.99, 'Pepsi': 8.19, 'Guaraná Antarctica': 8.49, promo: [] }
    }
  },
  { id: 'sabao', categoria: 'Limpeza', nome: 'Sabão em Pó 1,6kg', marcas: ['Omo', 'Brilhante', 'Tixan Ypê', 'Ariel', 'Surf', 'Urca'],
    precos: {
      'Assaí Atacadista': { 'Omo': 21.90, 'Surf': 15.10, 'Urca': 14.40, 'Ariel': 21.40, 'Brilhante': 16.50, 'Tixan Ypê': 14.90, promo: ['Tixan Ypê'] },
      'Atacadão': { 'Omo': 19.99, 'Surf': 13.19, 'Urca': 12.49, 'Ariel': 19.49, 'Brilhante': 15.90, 'Tixan Ypê': 15.40, promo: ['Omo'] },
      'Atacadão Dia a Dia': { 'Omo': 20.49, 'Surf': 13.69, 'Urca': 12.99, 'Ariel': 19.99, 'Brilhante': 15.49, 'Tixan Ypê': 14.49, promo: ['Tixan Ypê'] },
      'Tatico': { 'Omo': 22.90, 'Surf': 16.10, 'Urca': 15.40, 'Ariel': 22.40, 'Brilhante': 14.99, 'Tixan Ypê': 15.90, promo: ['Brilhante'] },
      'Ultrabox': { 'Omo': 21.50, 'Surf': 14.70, 'Urca': 14.00, 'Ariel': 21.00, 'Brilhante': 16.20, 'Tixan Ypê': 15.10, promo: [] },
      'Dona de Casa': { 'Omo': 23.50, 'Surf': 16.70, 'Urca': 16.00, 'Ariel': 23.00, 'Brilhante': 17.20, 'Tixan Ypê': 16.20, promo: [] },
      'Super Veneza': { 'Omo': 23.50, 'Surf': 16.70, 'Urca': 16.00, 'Ariel': 23.00, 'Brilhante': 17.20, 'Tixan Ypê': 16.20, promo: [] },
      'Fort Atacadista': { 'Omo': 23.50, 'Surf': 16.70, 'Urca': 16.00, 'Ariel': 23.00, 'Brilhante': 17.20, 'Tixan Ypê': 16.20, promo: [] }
    }
  },
  { id: 'detergente', categoria: 'Limpeza', nome: 'Detergente Líquido 500ml', marcas: ['Ypê', 'Limpol', 'Minuano', 'Brilux', 'Odd'],
    precos: {
      'Assaí Atacadista': { 'Ypê': 2.29, 'Limpol': 2.09, 'Minuano': 1.99, promo: ['Minuano'] },
      'Atacadão': { 'Ypê': 2.19, 'Limpol': 1.99, 'Minuano': 2.05, promo: ['Limpol'] },
      'Atacadão Dia a Dia': { 'Ypê': 2.15, 'Limpol': 1.95, 'Minuano': 1.89, promo: ['Minuano', 'Ypê'] },
      'Tatico': { 'Ypê': 2.35, 'Limpol': 2.15, 'Minuano': 1.95, promo: [] },
      'Ultrabox': { 'Ypê': 2.25, 'Limpol': 2.05, 'Minuano': 1.99, promo: [] },
      'Dona de Casa': { 'Ypê': 2.59, 'Limpol': 2.39, 'Minuano': 2.29, promo: [] },
      'Super Veneza': { 'Ypê': 2.59, 'Limpol': 2.39, 'Minuano': 2.29, promo: [] },
      'Fort Atacadista': { 'Ypê': 2.59, 'Limpol': 2.39, 'Minuano': 2.29, promo: [] }
    }
  },
  { id: 'agua_sanitaria', categoria: 'Limpeza', nome: 'Água Sanitária 2L', marcas: ['Qboa', 'Ypê', 'Candura'],
    precos: {
      'Assaí Atacadista': { 'Qboa': 6.49, 'Ypê': 5.99, 'Candura': 5.29, promo: ['Candura'] },
      'Atacadão': { 'Qboa': 6.29, 'Ypê': 5.79, 'Candura': 5.39, promo: [] },
      'Atacadão Dia a Dia': { 'Qboa': 6.19, 'Ypê': 5.69, 'Candura': 4.99, promo: ['Candura'] },
      'Tatico': { 'Qboa': 6.59, 'Ypê': 6.09, 'Candura': 5.19, promo: [] },
      'Ultrabox': { 'Qboa': 6.39, 'Ypê': 5.89, 'Candura': 5.25, promo: [] },
      'Dona de Casa': { 'Qboa': 7.19, 'Ypê': 6.69, 'Candura': 5.89, promo: [] },
      'Super Veneza': { 'Qboa': 7.19, 'Ypê': 6.69, 'Candura': 5.89, promo: [] },
      'Fort Atacadista': { 'Qboa': 7.19, 'Ypê': 6.69, 'Candura': 5.89, promo: [] }
    }
  },
  { id: 'papel', categoria: 'Higiene', nome: 'Papel Higiênico 12un', marcas: ['Neve', 'Personal', 'Fofinho', 'Dualette', 'Sublime', 'Scott'],
    precos: {
      'Assaí Atacadista': { 'Neve': 21.90, 'Dualette': 19.40, 'Sublime': 17.70, 'Scott': 18.10, 'Personal': 17.90, 'Fofinho': 15.49, promo: ['Fofinho'] },
      'Atacadão': { 'Neve': 20.90, 'Dualette': 18.40, 'Sublime': 16.70, 'Scott': 17.10, 'Personal': 17.49, 'Fofinho': 15.90, promo: ['Personal'] },
      'Atacadão Dia a Dia': { 'Neve': 21.40, 'Dualette': 18.90, 'Sublime': 17.20, 'Scott': 17.60, 'Personal': 16.99, 'Fofinho': 14.99, promo: ['Fofinho'] },
      'Tatico': { 'Neve': 22.50, 'Dualette': 20.00, 'Sublime': 18.30, 'Scott': 18.70, 'Personal': 18.20, 'Fofinho': 15.20, promo: [] },
      'Ultrabox': { 'Neve': 21.80, 'Dualette': 19.30, 'Sublime': 17.60, 'Scott': 18.00, 'Personal': 17.80, 'Fofinho': 15.60, promo: [] },
      'Dona de Casa': { 'Neve': 23.90, 'Dualette': 21.40, 'Sublime': 19.70, 'Scott': 20.10, 'Personal': 19.50, 'Fofinho': 16.90, promo: [] },
      'Super Veneza': { 'Neve': 23.90, 'Dualette': 21.40, 'Sublime': 19.70, 'Scott': 20.10, 'Personal': 19.50, 'Fofinho': 16.90, promo: [] },
      'Fort Atacadista': { 'Neve': 23.90, 'Dualette': 21.40, 'Sublime': 19.70, 'Scott': 20.10, 'Personal': 19.50, 'Fofinho': 16.90, promo: [] }
    }
  },
  { id: 'creme_dental', categoria: 'Higiene', nome: 'Creme Dental 90g', marcas: ['Colgate', 'Sorriso', 'Oral-B', 'Close-Up', 'Sensodyne'],
    precos: {
      'Assaí Atacadista': { 'Colgate': 3.99, 'Sensodyne': 11.49, 'Close-Up': 3.39, 'Sorriso': 2.99, 'Oral-B': 3.79, promo: ['Sorriso'] },
      'Atacadão': { 'Colgate': 3.89, 'Sensodyne': 11.39, 'Close-Up': 3.29, 'Sorriso': 2.89, 'Oral-B': 3.69, promo: [] },
      'Atacadão Dia a Dia': { 'Colgate': 3.79, 'Sensodyne': 11.29, 'Close-Up': 3.19, 'Sorriso': 2.79, 'Oral-B': 3.59, promo: ['Sorriso'] },
      'Tatico': { 'Colgate': 4.19, 'Sensodyne': 11.69, 'Close-Up': 3.59, 'Sorriso': 3.09, 'Oral-B': 3.89, promo: [] },
      'Ultrabox': { 'Colgate': 3.95, 'Sensodyne': 11.45, 'Close-Up': 3.35, 'Sorriso': 2.95, 'Oral-B': 3.75, promo: [] },
      'Dona de Casa': { 'Colgate': 4.49, 'Sensodyne': 11.99, 'Close-Up': 3.89, 'Sorriso': 3.39, 'Oral-B': 4.19, promo: [] },
      'Super Veneza': { 'Colgate': 4.49, 'Sensodyne': 11.99, 'Close-Up': 3.89, 'Sorriso': 3.39, 'Oral-B': 4.19, promo: [] },
      'Fort Atacadista': { 'Colgate': 4.49, 'Sensodyne': 11.99, 'Close-Up': 3.89, 'Sorriso': 3.39, 'Oral-B': 4.19, promo: [] }
    }
  }
];
const _mkAll = Object.keys(CATALOGO[0].precos);
const _addCat = (id, categoria, nome, marcas, baseP, promoM) => {
  const precos = {};
  _mkAll.forEach((mk, idx) => {
    const fator = 1 + ((idx % 4) * 0.03);
    const tab = { promo: idx % 3 === 0 ? [promoM] : [] };
    marcas.forEach((mc, i) => { tab[mc] = +(baseP * fator * (1 + i * 0.04)).toFixed(2); });
    precos[mk] = tab;
  });
  CATALOGO.push({ id, categoria, nome, marcas, precos });
};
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







