export const formats: readonly (readonly [string,string])[] = [
  [
    "n : int ≥ 0",
    "int"
  ],
  [
    "xs : list (éléments hachables)",
    "list"
  ],
  [
    "s : str",
    "dict[str, int]"
  ],
  [
    "s : str",
    "bool"
  ],
  [
    "s : str",
    "str (Base64)"
  ],
  [
    "s : str",
    "str (64 caractères hexadécimaux)"
  ],
  [
    "s : str ; k : int",
    "str"
  ],
  [
    "items : list[tuple[prix, quantité]]",
    "nombre"
  ],
  [
    "n : int ≥ 0",
    "int"
  ],
  [
    "n : int ≥ 0",
    "int"
  ],
  [
    "xs : liste triée ; x : valeur recherchée",
    "int (indice ou -1)"
  ],
  [
    "s : str",
    "bool"
  ],
  [
    "xs : list[tuple[début, fin]]",
    "list[tuple[début, fin]]"
  ],
  [
    "xs : list ; n : int > 0",
    "générateur de listes"
  ],
  [
    "fn : fonction",
    "fonction décorée"
  ],
  [
    "raw : str (JSON, tableau d’objets avec name)",
    "list[str]"
  ],
  [
    "raw : str (CSV avec colonne amount)",
    "int"
  ],
  [
    "x : valeur quelconque",
    "int | None"
  ],
  [
    "key : str ; msg : str",
    "str (64 caractères hexadécimaux)"
  ],
  [
    "data : bytes ; key : int de 0 à 255",
    "bytes"
  ],
  [
    "rows : list[tuple[produit, prix, quantité]]",
    "dict[produit, nombre]"
  ],
  [
    "graph : dict[str, list[str]] ; start, end : str",
    "int (distance ou -1)"
  ],
  [
    "prices : list[nombre]",
    "nombre arrondi"
  ],
  [
    "stock : dict[str, int] ; item : str ; qty : int",
    "bool"
  ],
  [
    "ids : list[str]",
    "list[str]"
  ],
  [
    "a, b : tuple[début, fin]",
    "bool"
  ],
  [
    "xs : list[nombre]",
    "nombre | None"
  ],
  [
    "weight : nombre (kg)",
    "int"
  ],
  [
    "users : liste de dictionnaires avec email ; email : str",
    "dict | None"
  ],
  [
    "lines : list[str]",
    "int"
  ],
  [
    "expected, actual : list[str]",
    "list[str]"
  ],
  [
    "scores : list[tuple[str, nombre]]",
    "list[tuple[str, nombre]]"
  ],
  [
    "rows : list[nombre]",
    "nombre"
  ],
  [
    "items : list ; n, size : int positifs",
    "list"
  ],
  [
    "price, rate : nombres",
    "nombre ; ValueError si taux invalide"
  ],
  [
    "xs : list[nombre]",
    "dict avec count, min, max"
  ],
  [
    "s : str ; n : int",
    "str"
  ],
  [
    "rows : list[tuple[client, montant]]",
    "dict[client, list[montant]]"
  ],
  [
    "slots : list[tuple[début, fin]] ; requested : tuple[début, fin]",
    "bool"
  ],
  [
    "old, new : dict",
    "dict avec added, removed, changed (listes)"
  ],
  [
    "items : list ; size : int positif",
    "list[list]"
  ],
  [
    "rows : list[tuple[clé, valeur]]",
    "dict"
  ],
  [
    "path : str",
    "str"
  ],
  [
    "defaults, overrides : dict",
    "dict"
  ],
  [
    "xs : list[nombre] ; k : int positif",
    "list[nombre]"
  ],
  [
    "xs : list de valeurs comparables et hachables",
    "list"
  ],
  [
    "xs : liste imbriquée",
    "list"
  ],
  [
    "jobs : list[tuple[str, priorité]]",
    "str | None"
  ],
  [
    "route : list[str] ; edges : dict[tuple[str,str], nombre]",
    "nombre | None"
  ],
  [
    "items : list[str] ; q : str",
    "list[str]"
  ],
  [
    "rows : dict sérialisable en JSON",
    "str (JSON)"
  ],
  [
    "data : bytes ; expected : str",
    "bool"
  ],
  [
    "start, end : str au format HH:MM",
    "int (minutes)"
  ],
  [
    "roles : list[str] ; rights : dict[str,list[str]] ; action : str",
    "bool"
  ],
  [
    "a, b : str (versions numériques)",
    "bool"
  ],
  [
    "accounts : dict[str,nombre] ; src, dst : str ; amount : nombre",
    "dict"
  ],
  [
    "tree : dict imbriqué, feuilles numériques",
    "nombre"
  ],
  [
    "graph : dict[str,list[str]]",
    "list[str]"
  ],
  [
    "s : str",
    "list[tuple[str,int]]"
  ],
  [
    "requests : list[str] ; capacity : int",
    "list[str]"
  ],
  [
    "values : list[nombre] ; threshold : nombre",
    "list[tuple[int,int]]"
  ],
  [
    "graph : dict[str,list[str]] ; start : str",
    "list[str]"
  ],
  [
    "a, b : dict[str,nombre]",
    "dict[str,nombre]"
  ],
  [
    "rows : list[dict]",
    "list[int]"
  ],
  [
    "xs : list[nombre] ; k : int positif",
    "nombre | None"
  ],
  [
    "jobs : liste de tuples (identifiant, arrivée, durée)",
    "list[str]"
  ],
  [
    "graph : dict[str,list[tuple[str,nombre]]] ; start, end : str",
    "nombre | None"
  ],
  [
    "values : list[int] ; amount : int",
    "int"
  ],
  [
    "payments : list[tuple[id, facture, montant]] ; invoices : list[tuple[id,montant]]",
    "dict avec balances, unknown, settled"
  ],
  [
    "jobs : list[tuple[id,début,fin,ressources]] ; capacity : int",
    "dict avec accepted, rejected, peak"
  ],
  [
    "events : list[tuple[id,document,version,contenu ou None]]",
    "dict avec documents, versions, ignored"
  ],
  [
    "graph : dict[str,list[str]] ; failed : list[str]",
    "dict[str,int]"
  ]
];
