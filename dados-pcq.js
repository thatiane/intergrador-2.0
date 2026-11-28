// ============================================================
// DADOS DE MONITORAMENTO (PCQ) - YPORÃ
// Atualize apenas este arquivo quando houver novas coletas.
// ============================================================

const monthNames = {
  junho: "Junho/2026",
  agosto: "Agosto/2026",
  setembro: "Setembro/2026",
  outubro: "Outubro/2026",
  novembro: "Novembro/2026"
};

const pcqData = {
  P1: {
    bairro: "Paraíso dos Ipês",
    tipo: "Residencial",
    endereco: "Rua 21, n. 201",
    coordenadas: `10°11'48.13"S 48°54'32.24"W`,
    junho: {
      ph: "7,76",
      cor: "0",
      turbidez: "1,67",
      fluoreto: "0,52",
      cloro: "0,42",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    agosto: {
      ph: "7,7",
      cor: "0",
      turbidez: "1,76",
      fluoreto: "0,67",
      cloro: "1,19",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    setembro: {
      ph: "7,92",
      cor: "0",
      turbidez: "1,75",
      fluoreto: "0,14",
      cloro: "0,65",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    outubro: {
      semAgua: true
    },
    novembro: {
      ph: "7,37",
      cor: "0",
      turbidez: "1,3",
      fluoreto: "0,16",
      cloro: "0,08",
      coliformesTotais: "206,4",
      coliformesTermotolerantes: "2"
    }
  },

  P2: {
    bairro: "Área Verde",
    tipo: "Residencial",
    endereco: "Rua 02, n. 106",
    coordenadas: `10°11'12.04"S 48°54'11.19"W`,
    junho: {
      ph: "6,75",
      cor: "0",
      turbidez: "1,42",
      fluoreto: "0,13",
      cloro: "0,36",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    agosto: {
      ph: "6,76",
      cor: "0",
      turbidez: "1,24",
      fluoreto: "0,33",
      cloro: "0,53",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    setembro: {
      ph: "6,85",
      cor: "0",
      turbidez: "1,55",
      fluoreto: "0,28",
      cloro: "0,19",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    outubro: {
      ph: "6,7",
      cor: "0",
      turbidez: "6,5",
      fluoreto: "0,39",
      cloro: "0,06",
      coliformesTotais: "1046,2",
      coliformesTermotolerantes: "178,9"
    },
    novembro: {
      ph: "6,66",
      cor: "0",
      turbidez: "1,47",
      fluoreto: "<0,02",
      cloro: "0,38",
      coliformesTotais: "52,9",
      coliformesTermotolerantes: "Ausente"
    }
  },

  P3: {
    bairro: "Setor Bueno",
    tipo: "Comercial",
    endereco: "Rua 06, Qd. 01, Lt. 39",
    coordenadas: `10°11'04.05"S 48°54'37.22"W`,
    junho: {
      ph: "7,8",
      cor: "0",
      turbidez: "2,08",
      fluoreto: "0,72",
      cloro: "0,73",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    agosto: {
      ph: "7,21",
      cor: "0",
      turbidez: "1,06",
      fluoreto: "0,95",
      cloro: "1,18",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    setembro: {
      ph: "7,4",
      cor: "0",
      turbidez: "1,58",
      fluoreto: "0,61",
      cloro: "0,38",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    outubro: {
      ph: "7,2",
      cor: "5,12",
      turbidez: "3,41",
      fluoreto: "1,04",
      cloro: "1,33",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    novembro: {
      semAgua: true
    }
  },

  P4: {
    bairro: "Setor Marista",
    tipo: "Residencial",
    endereco: "Rua José Ferreira Borges, prox. ao complexo poliesportivo",
    coordenadas: `10°11'38.02"S 48°55'08.04"W`,
    junho: {
      ph: "7,23",
      cor: "0",
      turbidez: "1,31",
      fluoreto: "0,83",
      cloro: "0,66",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    agosto: {
      ph: "7,29",
      cor: "0",
      turbidez: "1,9",
      fluoreto: "0,75",
      cloro: "0,97",
      coliformesTotais: "1",
      coliformesTermotolerantes: "Ausente"
    },
    setembro: {
      ph: "7,36",
      cor: "0",
      turbidez: "1,37",
      fluoreto: "0,78",
      cloro: "0,5",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    outubro: {
      ph: "7,5",
      cor: "0",
      turbidez: "2,91",
      fluoreto: "1",
      cloro: "1,44",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    novembro: {
      semAgua: true
    }
  },

  P5: {
    bairro: "Nova Fronteira",
    tipo: "Comercial",
    endereco: "Rua 06, Qd. 23, Lt. 44 (Borracharia do Galo)",
    coordenadas: `10°11'58.7"S 48°53'23.8"W`,
    junho: {
      ph: "7,54",
      cor: "0",
      turbidez: "1,82",
      fluoreto: "0,25",
      cloro: "0,63",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    agosto: {
      ph: "7,5",
      cor: "0",
      turbidez: "1,51",
      fluoreto: "0,77",
      cloro: "1,08",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    setembro: {
      ph: "7,45",
      cor: "0",
      turbidez: "1,46",
      fluoreto: "0,615",
      cloro: "0,795",
      coliformesTotais: "1",
      coliformesTermotolerantes: "Ausente"
    },
    outubro: {
      semAgua: true
    },
    novembro: {
      ph: "7,47",
      cor: "0",
      turbidez: "1,79",
      fluoreto: "0,77",
      cloro: "0,42",
      coliformesTotais: "1",
      coliformesTermotolerantes: "Ausente"
    }
  },

  P6: {
    bairro: "Jardim América",
    tipo: "Residencial",
    endereco: "Rua 13, n. 1760, Qd. 52, Lt. 03",
    coordenadas: `10°11'39.7"S 48°54'24.0"W`,
    junho: {
      ph: "7,33",
      cor: "0",
      turbidez: "2,04",
      fluoreto: "0,47",
      cloro: "0,61",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    agosto: {
      ph: "7,47",
      cor: "0",
      turbidez: "1,51",
      fluoreto: "0,705",
      cloro: "1,05",
      coliformesTotais: "5",
      coliformesTermotolerantes: "Ausente"
    },
    setembro: {
      ph: "7,34",
      cor: "0",
      turbidez: "1,91",
      fluoreto: "0,71",
      cloro: "0,65",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    outubro: {
      ph: "7,04",
      cor: "0",
      turbidez: "2,29",
      fluoreto: "0,195",
      cloro: "0,07",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    novembro: {
      ph: "7,05",
      cor: "0",
      turbidez: "1,83",
      fluoreto: "0,9",
      cloro: "0,715",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    }
  },

  P7: {
    bairro: "Parque das Águas",
    tipo: "Comercial",
    endereco: "Av. Beira Lago, Parque das Águas",
    coordenadas: `10°11'09.1"S 48°53'15.9"W`,
    junho: {
      ph: "7,11",
      cor: "0",
      turbidez: "1,52",
      fluoreto: "0,8",
      cloro: "0,35",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    agosto: {
      ph: "7,44",
      cor: "0",
      turbidez: "1,67",
      fluoreto: "0,84",
      cloro: "0,86",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    setembro: {
      ph: "7,43",
      cor: "0",
      turbidez: "1,47",
      fluoreto: "0,605",
      cloro: "0,07",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    outubro: {
      ph: "7,71",
      cor: "1",
      turbidez: "0,1",
      fluoreto: "0,78",
      cloro: "1,21",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    novembro: {
      ph: "7,39",
      cor: "0",
      turbidez: "1,66",
      fluoreto: "1,12",
      cloro: "0,25",
      coliformesTotais: "3,1",
      coliformesTermotolerantes: "Ausente"
    }
  },

  P8: {
    bairro: "Setor Bela Vista",
    tipo: "Residencial",
    endereco: "Rua Barão do Rio Branco, n. 1003",
    coordenadas: `10°10'48.7"S 48°53'02.9"W`,
    junho: {
      ph: "7,04",
      cor: "0",
      turbidez: "1,57",
      fluoreto: "0,63",
      cloro: "0,78",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    agosto: {
      ph: "7,25",
      cor: "0",
      turbidez: "1,46",
      fluoreto: "1,08",
      cloro: "1,43",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    setembro: {
      ph: "7,56",
      cor: "0",
      turbidez: "1,25",
      fluoreto: "0,415",
      cloro: "0,705",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    outubro: {
      ph: "7,62",
      cor: "0",
      turbidez: "1,17",
      fluoreto: "0,94",
      cloro: "3,31",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    novembro: {
      ph: "7,25",
      cor: "0",
      turbidez: "1,8",
      fluoreto: "1,07",
      cloro: "0,97",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    }
  },

  P9: {
    bairro: "Residencial Serra Verde",
    tipo: "Residencial",
    endereco: "A definir",
    coordenadas: `10°11'42.30"S 48°52'19.68"W`,
    junho: {
      ph: "8,17",
      cor: "0",
      turbidez: "1,53",
      fluoreto: "0,8",
      cloro: "0,06",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    agosto: {
      ph: "7,47",
      cor: "0,18",
      turbidez: "1,75",
      fluoreto: "0,58",
      cloro: "0,05",
      coliformesTotais: "3,1",
      coliformesTermotolerantes: "Ausente"
    },
    setembro: {
      ph: "7,74",
      cor: "0",
      turbidez: "1,86",
      fluoreto: "0,495",
      cloro: "0,065",
      coliformesTotais: "26,2",
      coliformesTermotolerantes: "Ausente"
    },
    outubro: {
      ph: "8,25",
      cor: "0",
      turbidez: "3,05",
      fluoreto: "0,815",
      cloro: "0,08",
      coliformesTotais: "19,9",
      coliformesTermotolerantes: "Ausente"
    },
    novembro: {
      ph: "7,76",
      cor: "0",
      turbidez: "1,86",
      fluoreto: "0,9",
      cloro: "0,24",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    }
  },

  P10: {
    bairro: "Jardim Limeira",
    tipo: "Residencial",
    endereco: "Rua 25B, Qd. 31, Lt. 37",
    coordenadas: `10°11'12.69"S 48°52'26.83"W`,
    junho: {
      ph: "7,47",
      cor: "4,2",
      turbidez: "2,94",
      fluoreto: "0,63",
      cloro: "0,18",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    agosto: {
      ph: "7,22",
      cor: "0",
      turbidez: "1,4",
      fluoreto: "0,57",
      cloro: "0,11",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    setembro: {
      ph: "7,47",
      cor: "0",
      turbidez: "1,92",
      fluoreto: "0,173",
      cloro: "0,06",
      coliformesTotais: "235,9",
      coliformesTermotolerantes: "Ausente"
    },
    outubro: {
      ph: "7,66",
      cor: "0",
      turbidez: "2,41",
      fluoreto: "0,575",
      cloro: "0,045",
      coliformesTotais: "114,5",
      coliformesTermotolerantes: "Ausente"
    },
    novembro: {
      ph: "7,22",
      cor: "0",
      turbidez: "1,63",
      fluoreto: "0,85",
      cloro: "0,05",
      coliformesTotais: "9,7",
      coliformesTermotolerantes: "Ausente"
    }
  },

  P11: {
    bairro: "Parque dos Buritis",
    tipo: "Residencial",
    endereco: "Rua 10 (Casa de esquina com a Assembleia de Deus)",
    coordenadas: `10°09'39.54"S 48°52'23.39"W`,
    junho: {
      ph: "7,34",
      cor: "0",
      turbidez: "1,1",
      fluoreto: "0,4",
      cloro: "0,63",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    agosto: {
      ph: "7,35",
      cor: "0",
      turbidez: "1,43",
      fluoreto: "0,52",
      cloro: "0,35",
      coliformesTotais: "14,8",
      coliformesTermotolerantes: "Ausente"
    },
    setembro: {
      ph: "7,45",
      cor: "0",
      turbidez: "1,77",
      fluoreto: "0,465",
      cloro: "0,235",
      coliformesTotais: "12,2",
      coliformesTermotolerantes: "Ausente"
    },
    outubro: {
      ph: "7,65",
      cor: "0",
      turbidez: "2,48",
      fluoreto: "0,925",
      cloro: "1,08",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    novembro: {
      ph: "7,23",
      cor: "0",
      turbidez: "1,56",
      fluoreto: "0,915",
      cloro: "0,07",
      coliformesTotais: "2",
      coliformesTermotolerantes: "Ausente"
    }
  },

  P12: {
    bairro: "Setor Universitário",
    tipo: "Comercial",
    endereco: "Avenida Paraíso",
    coordenadas: `10°12'30.15"S 48°52'56.35"W`,
    junho: {
      ph: "8,05",
      cor: "0",
      turbidez: "1,34",
      fluoreto: "0,13",
      cloro: "1,27",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    agosto: {
      ph: "8,05",
      cor: "0",
      turbidez: "1,28",
      fluoreto: "0,02",
      cloro: "0,93",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    setembro: {
      ph: "8,04",
      cor: "0",
      turbidez: "1,75",
      fluoreto: "<0,02",
      cloro: "0,95",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    outubro: {
      ph: "8,17",
      cor: "0",
      turbidez: "2,46",
      fluoreto: ">0,02",
      cloro: "1,185",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    novembro: {
      ph: "7,86",
      cor: "0",
      turbidez: "1,62",
      fluoreto: "0,315",
      cloro: "1,32",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    }
  },

  P13: {
    bairro: "Serrano I",
    tipo: "Residencial",
    endereco: "Rua Hugo de Carvalho Ramos, n. 225",
    coordenadas: `10°10'03.9"S 48°52'14.0"W`,
    junho: {
      ph: "7,65",
      cor: "0",
      turbidez: "1,48",
      fluoreto: "0,71",
      cloro: "0,81",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    agosto: {
      ph: "7,7",
      cor: "0",
      turbidez: "1,53",
      fluoreto: "0,495",
      cloro: "1,05",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    setembro: {
      ph: "7,81",
      cor: "0",
      turbidez: "1,66",
      fluoreto: "0,73",
      cloro: "0,55",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    outubro: {
      ph: "7,69",
      cor: "0",
      turbidez: "3,49",
      fluoreto: "0,32",
      cloro: "0,98",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    novembro: {
      ph: "7,83",
      cor: "0",
      turbidez: "3,05",
      fluoreto: "0,985",
      cloro: "0,12",
      coliformesTotais: "3,1",
      coliformesTermotolerantes: "Ausente"
    }
  },

  P14: {
    bairro: "Novo Jardim Paulista",
    tipo: "Residencial",
    endereco: "Rua 07, Qd. 39, S/N",
    coordenadas: `10°09'17.0"S 48°54'21.4"W`,
    junho: {
      ph: "7,57",
      cor: "0",
      turbidez: "2,03",
      fluoreto: "0,4",
      cloro: "0,28",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    agosto: {
      ph: "7,38",
      cor: "0",
      turbidez: "1,43",
      fluoreto: "0,2",
      cloro: "0,945",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    setembro: {
      ph: "7,5",
      cor: "0",
      turbidez: "1,05",
      fluoreto: "0,03",
      cloro: "0,66",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    outubro: {
      ph: "7,38",
      cor: "0",
      turbidez: "2,5",
      fluoreto: "0,28",
      cloro: "0,68",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    novembro: {
      ph: "7,56",
      cor: "0",
      turbidez: "1,74",
      fluoreto: "0,73",
      cloro: "0,21",
      coliformesTotais: "24,3",
      coliformesTermotolerantes: "Ausente"
    }
  },

  P15: {
    bairro: "Centro",
    tipo: "Comercial",
    endereco: "Rua Tupinambas, n. 603 (Em frente a Pedal Ciclo)",
    coordenadas: `10°10'16.4"S 48°53'08.4"W`,
    junho: {
      ph: "7,05",
      cor: "0",
      turbidez: "2,85",
      fluoreto: "0,16",
      cloro: "1,03",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    agosto: {
      ph: "7,26",
      cor: "0",
      turbidez: "1,56",
      fluoreto: "0,37",
      cloro: "1,47",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    setembro: {
      ph: "7,34",
      cor: "0",
      turbidez: "2,06",
      fluoreto: "0,58",
      cloro: "0,91",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    outubro: {
      ph: "7,4",
      cor: "0",
      turbidez: "3,01",
      fluoreto: "0,84",
      cloro: "1,15",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    novembro: {
      ph: "6,81",
      cor: "0",
      turbidez: "1,8",
      fluoreto: "0,375",
      cloro: "0,53",
      coliformesTotais: "1",
      coliformesTermotolerantes: "Ausente"
    }
  },

  P16: {
    bairro: "Oeste",
    tipo: "Comercial",
    endereco: "Bernardinho Maciel (próx. ao Supermercado econômico)",
    coordenadas: `10°10'45.4"S 48°53'54.2"W`,
    junho: {
      ph: "6,92",
      cor: "0",
      turbidez: "2",
      fluoreto: "0,58",
      cloro: "0,06",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    agosto: {
      ph: "7,28",
      cor: "0",
      turbidez: "1,71",
      fluoreto: "0,505",
      cloro: "0,675",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    setembro: {
      ph: "7,36",
      cor: "0",
      turbidez: "2,02",
      fluoreto: "0,25",
      cloro: "0,3",
      coliformesTotais: "1",
      coliformesTermotolerantes: "Ausente"
    },
    outubro: {
      ph: "7,22",
      cor: "0",
      turbidez: "4,36",
      fluoreto: "0,68",
      cloro: "0,79",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    novembro: {
      ph: "7,23",
      cor: "0",
      turbidez: "2,09",
      fluoreto: "0,79",
      cloro: "0,365",
      coliformesTotais: "2",
      coliformesTermotolerantes: "Ausente"
    }
  },

  P17: {
    bairro: "Serrano II",
    tipo: "Residencial",
    endereco: "Avenida João XIII",
    coordenadas: `10°10'45.40"S 48°52'23.16"W`,
    junho: {
      semColeta: true
    },
    agosto: {
      semColeta: true
    },
    setembro: {
      semColeta: true
    },
    outubro: {
      ph: "7,5",
      cor: "0",
      turbidez: "2,68",
      fluoreto: "0,6",
      cloro: "1,25",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    },
    novembro: {
      ph: "7,27",
      cor: "0",
      turbidez: "1,8",
      fluoreto: "0,88",
      cloro: "0,19",
      coliformesTotais: "Ausente",
      coliformesTermotolerantes: "Ausente"
    }
  }
};
