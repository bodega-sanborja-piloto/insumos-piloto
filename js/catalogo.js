/* Los 20 insumos del piloto (listado final del 20/11/2026). antes = minutos de búsqueda medidos el 26/10. sinMedir = no tiene medición previa: el valor es el promedio de los demás (no distorsiona el KPI3) y la tabla muestra «—». */
self.CATALOGO = [
  {"cod": "222-3924", "desc": "SDA FOLEY LATEX N14 2 VIAS BALON 5 A 15CC", "antes": 2},
  {"cod": "222-5852", "desc": "SDA SUCCION CONTROLADA N10", "antes": 3},
  {"cod": "223-2627", "desc": "ACIDO POLIGLICOLICO 2/0 AGUJA 1/2 CILINDRICA 24 A 26MM.", "antes": 2},
  {"cod": "223-2716", "desc": "ACIDO POLIGLICOLICO 3/0 AGUJA 1/2 CIRCULO CILINDRICA 24-26MM", "antes": 2},
  {"cod": "224-5898", "desc": "JERINGA 10CC.AG.21X1,1/2 PTA.L/LOOCK DESECH.", "antes": 5},
  {"cod": "224-5923", "desc": "JERINGA 20 CC.DESECH. PTA. L/LOCK CON AGUJA", "antes": 5},
  {"cod": "224-5929", "desc": "JERINGA 5 CC.AG.21X1,1/2 PTA.LUER SLIP DESECH.", "antes": 4},
  {"cod": "225-7060", "desc": "GUANTE EXAMEN M LATEX (CJ.X100)", "antes": 3.25, "sinMedir": true},
  {"cod": "225-7260", "desc": "GUANTE DE NITRILO \"S\" (CAJA 100 UD.)", "antes": 3.25, "sinMedir": true},
  {"cod": "227-0010", "desc": "KIT CURACION ESTERIL (BAND.COPELA.PINZAS,TIJERA, APOSITOS, TORULAS)", "antes": 2},
  {"cod": "345-0528", "desc": "CARGA ECHELON N 60 (AZUL)", "antes": 3},
  {"cod": "345-4895", "desc": "STAPPLER LINEAL CORTANTE N 75 (JOHNSON)", "antes": 4},
  {"cod": "877-8800", "desc": "SISTEMA RECOLECCION FLUIDOS DESECH. 1.5 A 1.8 LT", "antes": 4},
  {"cod": "922-0515", "desc": "CANULA YANKAUER 24 FR (7 - 8MM) CON BULBO", "antes": 2},
  {"cod": "922-4800", "desc": "TUBO ALARGADOR PARA OXIGENO 2 MT. LIBRE DE LATEX", "antes": 4},
  {"cod": "924-1315", "desc": "CIRCUITO ANESTESIA PEDIATRICO CON FILTRO Y LINEA DE CAPNOGRAFIA", "antes": 5},
  {"cod": "924-1320", "desc": "CIRCUITO ANESTESIA ADULTO 1.8MM C/BOLSA 3L Y CODO", "antes": 3},
  {"cod": "925-4160", "desc": "VENDA COBAN 5 CMS.", "antes": 3.25, "sinMedir": true},
  {"cod": "925-7380", "desc": "GASA PARAFINADA 10 X 10 CM EQUIVALENTE (JELONET)", "antes": 2},
  {"cod": "927-0166", "desc": "LÁPIZ ELECTRO BISTURÍ PUNTA PALETA RECUBIERTA CON ANTIADHERENTE PTFE", "antes": 3.25, "sinMedir": true}
];
/* Parámetros del listado definitivo (20/11/2026): unidad, saldo inicial (saldo del sistema), mínimo, máximo, consumo diario y plazo. Los 4 insumos nuevos (225-7060, 225-7260, 925-4160, 927-0166) no tienen mín/máx/consumo todavía: se completan en Inicio → insumo. Se cargan con el botón de Datos «Cargar listado definitivo». */
self.PARAM = {"222-3924": {"uni": "UD", "ini": 2950, "plazo": 5, "min": 420, "max": 485, "cons": 70}, "222-5852": {"uni": "UD", "ini": 10132, "plazo": 5, "min": 919, "max": 1060, "cons": 50}, "224-5898": {"uni": "UD", "ini": 38535, "plazo": 5, "min": 40471, "max": 46697, "cons": 5000}, "224-5923": {"uni": "UD", "ini": 8870, "plazo": 5, "min": 20740, "max": 23912, "cons": 400}, "224-5929": {"uni": "UD", "ini": 22478, "plazo": 5, "min": 17534, "max": 20232, "cons": 4500}, "223-2716": {"uni": "UD", "ini": 1189, "plazo": 5, "min": 527, "max": 608, "cons": 1008}, "223-2627": {"uni": "UD", "ini": 440, "plazo": 5, "min": 830, "max": 958, "cons": 288}, "227-0010": {"uni": "UD", "ini": 5062, "plazo": 5, "min": 3387, "max": 3909, "cons": 70}, "877-8800": {"uni": "UD", "ini": 1791, "plazo": 5, "min": 1495, "max": 1725, "cons": 50}, "345-0528": {"uni": "UD", "ini": 168, "plazo": 5, "min": 65, "max": 75, "cons": 8}, "345-4895": {"uni": "UD", "ini": 167, "plazo": 5, "min": 6, "max": 7, "cons": 1}, "922-0515": {"uni": "UD", "ini": 1992, "plazo": 5, "min": 233, "max": 269, "cons": 650}, "922-4800": {"uni": "UD", "ini": 449, "plazo": 5, "min": 191, "max": 220, "cons": 10}, "924-1315": {"uni": "UD", "ini": 425, "plazo": 5, "min": 137, "max": 158, "cons": 200}, "924-1320": {"uni": "UD", "ini": 860, "plazo": 5, "min": 861, "max": 993, "cons": 700}, "925-7380": {"uni": "SO", "ini": 784, "plazo": 5, "min": 287, "max": 332, "cons": 20}, "925-4160": {"uni": "UD", "ini": 22, "plazo": 5}, "927-0166": {"uni": "UD", "ini": 997, "plazo": 5}, "225-7260": {"uni": "CJ", "ini": 1592, "plazo": 5}, "225-7060": {"uni": "CJ", "ini": 942, "plazo": 5}};
