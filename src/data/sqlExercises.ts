import type {Exercise} from '../exercises';
export const sqlSchema = "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT NOT NULL, email TEXT);\nCREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL, price REAL NOT NULL);\nCREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL REFERENCES customers(id), status TEXT NOT NULL, total REAL NOT NULL, created_at TEXT NOT NULL);\nCREATE TABLE order_items (order_id INTEGER REFERENCES orders(id), product_id INTEGER REFERENCES products(id), quantity INTEGER NOT NULL, PRIMARY KEY(order_id, product_id));";
export const sqlSeed = "INSERT INTO customers VALUES (1,'Alice','Toulouse','alice@example.test'),(2,'Bruno','Paris',NULL),(3,'Chloé','Toulouse','chloe@example.test'),(4,'David','Lyon',NULL);\nINSERT INTO products VALUES (1,'Adaptateur','tech',20),(2,'Ballon','sport',15),(3,'Clavier','tech',50),(4,'Tapis','sport',10),(5,'Agenda','bureau',8),(6,'Altère','sport',50);\nINSERT INTO orders VALUES (1,1,'paid',100,'2026-01-02'),(2,1,'paid',60,'2026-01-04'),(3,2,'pending',50,'2026-01-03'),(4,3,'paid',20,'2026-01-03'),(5,2,'paid',0,'2026-01-05');\nINSERT INTO order_items VALUES (1,3,2),(2,1,3),(3,2,2),(4,1,1),(5,4,1);";
export const sqlVariant = "INSERT INTO customers VALUES (10,'Emma','Nice',NULL),(11,'Farid','Nice','f@example.test'),(12,'Gina','Paris',NULL);\nINSERT INTO products VALUES (10,'antennes','tech',100),(11,'Corde','sport',10),(12,'Livre','bureau',30),(13,'Sac','sport',50);\nINSERT INTO orders VALUES (10,10,'paid',50,'2026-02-01'),(11,10,'paid',51,'2026-02-01'),(12,11,'cancelled',120,'2026-02-02');\nINSERT INTO order_items VALUES (10,11,3),(11,10,1),(12,13,5);";
export const sqlFixtures = [sqlSchema+'\n'+sqlSeed, sqlSchema+'\n'+sqlVariant, sqlSchema, sqlSchema+'\n'+sqlSeed+'\n'+sqlVariant];
export const sqlExercises: Exercise[] = [
  [
    "Sélection de colonnes",
    "Bases",
    "Affiche le nom et la ville des clients, dans cet ordre.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Identifie la table des clients.",
    "SELECT name, city\nFROM customers;",
    "Débutant",
    [
      "Identifie la table des clients.",
      "Choisis name et city.",
      "Utilise SELECT name, city FROM customers."
    ],
    "SELECT choisit les colonnes ; FROM désigne la table."
  ],
  [
    "Filtrer les produits",
    "Bases",
    "Affiche les noms et prix des produits coûtant au moins 20 euros.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Travaille dans products.",
    "SELECT name, price\nFROM products\nWHERE price >= 20;",
    "Débutant",
    [
      "Travaille dans products.",
      "Compare price à 20.",
      "Ajoute WHERE price >= 20."
    ],
    "WHERE filtre les lignes ; >= inclut la borne."
  ],
  [
    "Conditions multiples",
    "Bases",
    "Retourne les id des commandes payées dont le montant dépasse strictement 50.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Repère status et total.",
    "SELECT id\nFROM orders\nWHERE status = 'paid' AND total > 50;",
    "Débutant",
    [
      "Repère status et total.",
      "Le montant doit dépasser 50.",
      "Combine status = 'paid' et total > 50 avec AND."
    ],
    "AND exige deux conditions vraies. Une chaîne SQL s'écrit entre apostrophes."
  ],
  [
    "Tri et limite",
    "Bases",
    "Retourne les trois produits les plus chers : nom, prix. En cas d'égalité, trie par id croissant.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Le prix décroît.",
    "SELECT name, price\nFROM products\nORDER BY price DESC, id ASC\nLIMIT 3;",
    "Débutant",
    [
      "Le prix décroît.",
      "Le deuxième critère est id croissant.",
      "Ajoute LIMIT 3 après ORDER BY."
    ],
    "ORDER BY trie ; DESC inverse l'ordre. LIMIT fixe le maximum de lignes."
  ],
  [
    "Valeurs uniques",
    "Bases",
    "Retourne les villes distinctes des clients.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Une ville peut apparaître plusieurs fois.",
    "SELECT DISTINCT city\nFROM customers;",
    "Débutant",
    [
      "Une ville peut apparaître plusieurs fois.",
      "Sélectionne une seule colonne.",
      "Ajoute DISTINCT avant city."
    ],
    "DISTINCT supprime les lignes identiques."
  ],
  [
    "Recherche de texte",
    "Filtres",
    "Affiche les noms des produits commençant par A, sans distinction de casse ASCII.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Le début du nom est imposé.",
    "SELECT name\nFROM products\nWHERE LOWER(name) LIKE 'a%';",
    "Débutant",
    [
      "Le début du nom est imposé.",
      "Normalise le nom en minuscules.",
      "Utilise LOWER(name) LIKE 'a%'."
    ],
    "LIKE recherche un motif ; % correspond à zéro ou plusieurs caractères. LOWER uniformise la casse."
  ],
  [
    "Valeurs manquantes",
    "Filtres",
    "Retourne les noms des clients dont l'email est NULL.",
    "-- Écris ta requête SQL ici\n",
    "",
    "La colonne email peut être absente.",
    "SELECT name\nFROM customers\nWHERE email IS NULL;",
    "Débutant",
    [
      "La colonne email peut être absente.",
      "Ne compare pas NULL avec =.",
      "Utilise WHERE email IS NULL."
    ],
    "NULL signifie valeur absente. IS NULL est le test approprié."
  ],
  [
    "Intervalle et catégories",
    "Filtres",
    "Retourne noms et prix des produits de catégorie sport ou tech, entre 10 et 50 euros inclus.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Les deux contraintes doivent être vraies.",
    "SELECT name, price\nFROM products\nWHERE category IN ('sport', 'tech')\n  AND price BETWEEN 10 AND 50;",
    "Débutant",
    [
      "Les deux contraintes doivent être vraies.",
      "Utilise IN pour les catégories.",
      "Combine IN et BETWEEN."
    ],
    "IN vérifie l'appartenance. BETWEEN inclut les bornes."
  ],
  [
    "Compter des lignes",
    "Agrégations",
    "Retourne le nombre de commandes payées, sous la forme d'une seule valeur.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Filtre les commandes payées.",
    "SELECT COUNT(*)\nFROM orders\nWHERE status = 'paid';",
    "Intermédiaire",
    [
      "Filtre les commandes payées.",
      "Tu veux une valeur, pas les commandes.",
      "Utilise COUNT(*) avec WHERE."
    ],
    "COUNT(*) compte les lignes filtrées."
  ],
  [
    "Chiffre d'affaires",
    "Agrégations",
    "Retourne le total des commandes payées, ou 0 si aucune ne correspond.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Ne prends que les commandes payées.",
    "SELECT COALESCE(SUM(total), 0)\nFROM orders\nWHERE status = 'paid';",
    "Intermédiaire",
    [
      "Ne prends que les commandes payées.",
      "SUM peut donner NULL si aucune ligne.",
      "Encadre SUM avec COALESCE(..., 0)."
    ],
    "SUM additionne ; COALESCE remplace NULL par une valeur de secours."
  ],
  [
    "Moyenne par catégorie",
    "Agrégations",
    "Retourne chaque catégorie présente et son prix moyen arrondi à deux décimales.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Une ligne par catégorie.",
    "SELECT category, ROUND(AVG(price), 2)\nFROM products\nGROUP BY category;",
    "Intermédiaire",
    [
      "Une ligne par catégorie.",
      "Regroupe avant de calculer la moyenne.",
      "Sélectionne category et ROUND(AVG(price), 2)."
    ],
    "GROUP BY construit un groupe par valeur ; AVG calcule la moyenne ; ROUND arrondit."
  ],
  [
    "Filtrer des groupes",
    "Agrégations",
    "Retourne les id des clients ayant au moins deux commandes, suivis du nombre de commandes.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Regroupe orders par customer_id.",
    "SELECT customer_id, COUNT(*)\nFROM orders\nGROUP BY customer_id\nHAVING COUNT(*) >= 2;",
    "Intermédiaire",
    [
      "Regroupe orders par customer_id.",
      "Compte les lignes de chaque groupe.",
      "Applique HAVING COUNT(*) >= 2."
    ],
    "HAVING filtre les groupes après agrégation ; WHERE filtre les lignes avant."
  ],
  [
    "Relier clients et commandes",
    "Jointures",
    "Retourne pour chaque commande son id et le nom du client associé.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Deux tables sont nécessaires.",
    "SELECT o.id, c.name\nFROM orders AS o\nJOIN customers AS c ON c.id = o.customer_id;",
    "Intermédiaire",
    [
      "Deux tables sont nécessaires.",
      "Relie les identifiants client.",
      "Sélectionne o.id et c.name."
    ],
    "JOIN combine des lignes selon ON ; orders.customer_id référence customers.id."
  ],
  [
    "Clients sans commande",
    "Jointures",
    "Retourne les noms des clients n'ayant passé aucune commande.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Pars de customers.",
    "SELECT c.name\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id\nWHERE o.id IS NULL;",
    "Intermédiaire",
    [
      "Pars de customers.",
      "Une jointure interne éliminerait ces clients.",
      "Utilise LEFT JOIN puis WHERE o.id IS NULL."
    ],
    "LEFT JOIN garde les lignes de gauche même sans correspondance."
  ],
  [
    "Commandes par client",
    "Jointures",
    "Retourne id, nom et nombre de commandes de chaque client, y compris zéro.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Garde tous les clients.",
    "SELECT c.id, c.name, COUNT(o.id)\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id\nGROUP BY c.id, c.name;",
    "Intermédiaire",
    [
      "Garde tous les clients.",
      "Compte une colonne non nulle de orders.",
      "Regroupe par c.id et c.name."
    ],
    "COUNT(colonne) ignore les NULL. COUNT(*) après LEFT JOIN compterait aussi les clients sans commande."
  ],
  [
    "Détails de commande",
    "Jointures",
    "Retourne id de commande, nom du produit et quantité pour chaque ligne de commande.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Pars de order_items.",
    "SELECT i.order_id, p.name, i.quantity\nFROM order_items AS i\nJOIN products AS p ON p.id = i.product_id;",
    "Intermédiaire",
    [
      "Pars de order_items.",
      "Le nom est dans products.",
      "Relie product_id à products.id."
    ],
    "order_items relie commandes et produits par leurs clés."
  ],
  [
    "Au-dessus de la moyenne",
    "Sous-requêtes",
    "Affiche noms et prix des produits plus chers que la moyenne globale.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Calcule la moyenne globale.",
    "SELECT name, price\nFROM products\nWHERE price > (SELECT AVG(price) FROM products);",
    "Avancé",
    [
      "Calcule la moyenne globale.",
      "Le seuil est dynamique.",
      "Compare price à (SELECT AVG(price) FROM products)."
    ],
    "Une sous-requête scalaire retourne une valeur utilisable dans une comparaison."
  ],
  [
    "Existence d'une commande",
    "Sous-requêtes",
    "Retourne les noms des clients ayant au moins une commande payée, sans dupliquer les clients.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Une ligne par client.",
    "SELECT c.name\nFROM customers AS c\nWHERE EXISTS (\n    SELECT 1 FROM orders AS o\n    WHERE o.customer_id = c.id AND o.status = 'paid'\n);",
    "Avancé",
    [
      "Une ligne par client.",
      "Teste l'existence d'une commande liée et payée.",
      "Utilise EXISTS avec o.customer_id = c.id."
    ],
    "EXISTS teste si une sous-requête retourne au moins une ligne."
  ],
  [
    "Catégoriser un montant",
    "SQL avancé",
    "Retourne id et l'étiquette 'large' si total >= 100, 'small' sinon.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Une étiquette par commande.",
    "SELECT id,\n       CASE WHEN total >= 100 THEN 'large'\n            ELSE 'small' END AS size\nFROM orders;",
    "Avancé",
    [
      "Une étiquette par commande.",
      "Le seuil 100 est inclus.",
      "Place CASE dans la liste des colonnes."
    ],
    "CASE WHEN ... THEN ... ELSE ... END calcule une valeur conditionnelle."
  ],
  [
    "CTE : synthèse client",
    "SQL avancé",
    "Retourne customer_id et somme des commandes payées pour les clients dont cette somme dépasse 100.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Prépare une synthèse par client.",
    "WITH paid_totals AS (\n    SELECT customer_id, SUM(total) AS amount\n    FROM orders\n    WHERE status = 'paid'\n    GROUP BY customer_id\n)\nSELECT customer_id, amount\nFROM paid_totals\nWHERE amount > 100;",
    "Avancé",
    [
      "Prépare une synthèse par client.",
      "Ne compte que les commandes payées.",
      "Filtre ensuite la synthèse sur le total > 100."
    ],
    "WITH crée une expression de table commune (CTE), utilisable dans la requête suivante."
  ],
  [
    "Classement des produits",
    "Fonctions fenêtre",
    "Retourne category, name et rang du prix dans la catégorie, du plus cher au moins cher. Les égalités partagent le rang sans trou.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Chaque produit reste une ligne.",
    "SELECT category, name,\n       DENSE_RANK() OVER (PARTITION BY category ORDER BY price DESC)\nFROM products;",
    "Avancé",
    [
      "Chaque produit reste une ligne.",
      "Partitionne par category.",
      "Utilise DENSE_RANK avec ORDER BY price DESC."
    ],
    "DENSE_RANK() OVER (...) calcule un classement sans saut ; PARTITION BY redémarre le classement par catégorie."
  ],
  [
    "Total cumulatif",
    "Fonctions fenêtre",
    "Retourne id et total cumulé des commandes payées, dans l'ordre croissant des id.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Filtre les commandes payées.",
    "SELECT id, SUM(total) OVER (\n    ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\n) AS running_total\nFROM orders\nWHERE status = 'paid'\nORDER BY id;",
    "Avancé",
    [
      "Filtre les commandes payées.",
      "Ordonne la fenêtre par id.",
      "Ajoute ORDER BY id au résultat final."
    ],
    "SUM(...) OVER calcule une somme sans regrouper les lignes. ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW définit une fenêtre cumulative."
  ],
  [
    "Rapport commercial",
    "Défis libres",
    "Retourne id, nom et montant payé de chaque client, y compris zéro. Trie par montant décroissant puis id croissant.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Inclus les clients sans paiement.",
    "SELECT c.id, c.name, COALESCE(SUM(o.total), 0) AS paid_total\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id AND o.status = 'paid'\nGROUP BY c.id, c.name\nORDER BY paid_total DESC, c.id;",
    "Avancé",
    [
      "Inclus les clients sans paiement.",
      "Une condition sur orders dans WHERE peut éliminer ces clients.",
      "Place le filtre paid dans ON et utilise COALESCE."
    ],
    "Place le filtre paid dans ON et utilise COALESCE."
  ],
  [
    "Produits non vendus",
    "Défis libres",
    "Retourne les noms des produits absents de toutes les lignes de commande, quel que soit le statut.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Une vente est représentée dans order_items.",
    "SELECT p.name\nFROM products AS p\nWHERE NOT EXISTS (\n    SELECT 1 FROM order_items AS i WHERE i.product_id = p.id\n);",
    "Avancé",
    [
      "Une vente est représentée dans order_items.",
      "Cherche l'absence de correspondance.",
      "Utilise NOT EXISTS sur les lignes liées."
    ],
    "Utilise NOT EXISTS sur les lignes liées."
  ],
  [
    "Panier reconstitué",
    "Défis libres",
    "Retourne id et montant calculé de chaque commande ayant une ligne : somme prix unitaire × quantité, arrondie à deux décimales. Ignore orders.total.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Le prix est dans products.",
    "SELECT i.order_id, ROUND(SUM(p.price * i.quantity), 2)\nFROM order_items AS i\nJOIN products AS p ON p.id = i.product_id\nGROUP BY i.order_id;",
    "Avancé",
    [
      "Le prix est dans products.",
      "Relie chaque ligne à son produit.",
      "Regroupe par order_id et additionne price * quantity."
    ],
    "Regroupe par order_id et additionne price * quantity."
  ],
  [
    "Dernière commande",
    "Défis libres",
    "Retourne id du client et id de sa commande la plus récente selon created_at ; en cas d'égalité le plus grand id gagne. Ignore les clients sans commande.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Classe les commandes à l'intérieur de chaque client.",
    "WITH ranked AS (\n    SELECT customer_id, id,\n           ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY created_at DESC, id DESC) AS position\n    FROM orders\n)\nSELECT customer_id, id FROM ranked WHERE position = 1;",
    "Avancé",
    [
      "Classe les commandes à l'intérieur de chaque client.",
      "Trie par date puis id décroissants.",
      "Garde la première ligne de chaque partition."
    ],
    "Garde la première ligne de chaque partition."
  ],
  [
    "Meilleures catégories",
    "Défis libres",
    "Retourne catégorie et quantité totale vendue uniquement dans les commandes payées. Garde les catégories dépassant 2 unités ; trie par quantité décroissante puis catégorie croissante.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Trois tables fournissent statut, quantité et catégorie.",
    "SELECT p.category, SUM(i.quantity) AS units\nFROM order_items AS i\nJOIN orders AS o ON o.id = i.order_id\nJOIN products AS p ON p.id = i.product_id\nWHERE o.status = 'paid'\nGROUP BY p.category\nHAVING SUM(i.quantity) > 2\nORDER BY units DESC, p.category;",
    "Avancé",
    [
      "Trois tables fournissent statut, quantité et catégorie.",
      "Relie commandes, lignes et produits.",
      "Regroupe, filtre avec HAVING, puis trie."
    ],
    "Regroupe, filtre avec HAVING, puis trie."
  ]
];
export const sqlConcepts: [string,string][] = [["Sélection de colonnes","SELECT choisit les colonnes ; FROM désigne la table."],["Filtrer les produits","WHERE filtre les lignes ; >= inclut la borne."],["Conditions multiples","AND exige deux conditions vraies. Une chaîne SQL s'écrit entre apostrophes."],["Tri et limite","ORDER BY trie ; DESC inverse l'ordre. LIMIT fixe le maximum de lignes."],["Valeurs uniques","DISTINCT supprime les lignes identiques."],["Recherche de texte","LIKE recherche un motif ; % correspond à zéro ou plusieurs caractères. LOWER uniformise la casse."],["Valeurs manquantes","NULL signifie valeur absente. IS NULL est le test approprié."],["Intervalle et catégories","IN vérifie l'appartenance. BETWEEN inclut les bornes."],["Compter des lignes","COUNT(*) compte les lignes filtrées."],["Chiffre d'affaires","SUM additionne ; COALESCE remplace NULL par une valeur de secours."],["Moyenne par catégorie","GROUP BY construit un groupe par valeur ; AVG calcule la moyenne ; ROUND arrondit."],["Filtrer des groupes","HAVING filtre les groupes après agrégation ; WHERE filtre les lignes avant."],["Relier clients et commandes","JOIN combine des lignes selon ON ; orders.customer_id référence customers.id."],["Clients sans commande","LEFT JOIN garde les lignes de gauche même sans correspondance."],["Commandes par client","COUNT(colonne) ignore les NULL. COUNT(*) après LEFT JOIN compterait aussi les clients sans commande."],["Détails de commande","order_items relie commandes et produits par leurs clés."],["Au-dessus de la moyenne","Une sous-requête scalaire retourne une valeur utilisable dans une comparaison."],["Existence d'une commande","EXISTS teste si une sous-requête retourne au moins une ligne."],["Catégoriser un montant","CASE WHEN ... THEN ... ELSE ... END calcule une valeur conditionnelle."],["CTE : synthèse client","WITH crée une expression de table commune (CTE), utilisable dans la requête suivante."],["Classement des produits","DENSE_RANK() OVER (...) calcule un classement sans saut ; PARTITION BY redémarre le classement par catégorie."],["Total cumulatif","SUM(...) OVER calcule une somme sans regrouper les lignes. ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW définit une fenêtre cumulative."],["Rapport commercial",""],["Produits non vendus",""],["Panier reconstitué",""],["Dernière commande",""],["Meilleures catégories",""]];
export const sqlOrdered: boolean[] = [false,false,false,true,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,true,true,false,false,false,true];
export const sqlTrainingCount = 22;
