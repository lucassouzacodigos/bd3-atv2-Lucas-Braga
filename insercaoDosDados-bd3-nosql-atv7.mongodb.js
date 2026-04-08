use("BD3-NoSQL-Produtos")

const collection = 'bd3-nosql-atv7'

db[collection].insertMany([
  {
    "cod_produto": 1,
    "nome_produto": "Mouse Gamer RGB",
    "desc_produto": "Mouse com iluminação RGB e alta precisão para jogos",
    "valor": 129.90
  },
  {
    "cod_produto": 2,
    "nome_produto": "Teclado Mecânico",
    "desc_produto": "Teclado com switches mecânicos e iluminação LED",
    "valor": 349.50
  },
  {
    "cod_produto": 3,
    "nome_produto": "Monitor 24 Polegadas",
    "desc_produto": "Monitor Full HD com taxa de atualização de 75Hz",
    "valor": 899.99
  },
  {
    "cod_produto": 4,
    "nome_produto": "Headset Gamer",
    "desc_produto": "Headset com som surround e microfone ajustável",
    "valor": 199.90
  },
  {
    "cod_produto": 5,
    "nome_produto": "Webcam HD",
    "desc_produto": "Câmera com resolução HD ideal para chamadas de vídeo",
    "valor": 149.75
  },
  {
    "cod_produto": 6,
    "nome_produto": "SSD 480GB",
    "desc_produto": "Unidade de armazenamento rápida com 480GB de capacidade",
    "valor": 289.00
  },
  {
    "cod_produto": 7,
    "nome_produto": "Cadeira Gamer",
    "desc_produto": "Cadeira ergonômica com ajuste de altura e inclinação",
    "valor": 799.90
  },
  {
    "cod_produto": 8,
    "nome_produto": "Roteador Wi-Fi",
    "desc_produto": "Roteador com alta velocidade e cobertura ampliada",
    "valor": 259.60
  },
  {
    "cod_produto": 9,
    "nome_produto": "Impressora Multifuncional",
    "desc_produto": "Impressora com funções de cópia, digitalização e impressão",
    "valor": 599.45
  },
  {
    "cod_produto": 10,
    "nome_produto": "Caixa de Som Bluetooth",
    "desc_produto": "Caixa portátil com conexão Bluetooth e som potente",
    "valor": 199.99
  }
])

