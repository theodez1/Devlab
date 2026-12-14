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
      "Imagine une ligne de résultat pour chaque client. Quelles informations doivent apparaître ?",
      "Les deux informations sont dans customers. Une projection permet de ne retenir que certaines colonnes.",
      "Écris SELECT <colonnes> FROM <table>. Place name avant city ; n'ajoute pas DISTINCT."
    ],
    "FROM customers fournit une ligne par client. La projection name, city conserve chaque ligne et choisit les deux colonnes dans l'ordre demandé. DISTINCT serait incorrect si plusieurs clients partagent les mêmes valeurs."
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
      "La condition doit inclure exactement 20 euros. Quels produits dois-tu éliminer ?",
      "Tu n'as besoin que de products et d'un filtre sur price.",
      "Après SELECT et FROM, ajoute WHERE avec une comparaison inclusive."
    ],
    "La condition price >= 20 inclut exactement 20 et exclut les prix inférieurs. SELECT ne retourne que le nom et le prix."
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
      "Une commande doit satisfaire simultanément deux critères.",
      "Utilise un test sur status et un autre sur total. Les apostrophes servent aux chaînes.",
      "Relie les deux conditions avec AND ; la comparaison du montant est stricte."
    ],
    "Le filtre combine le statut paid et le montant strictement supérieur à 50. Une commande de 50 est exclue, même si elle est payée."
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
    "Le prix décroissant place les produits chers en premier. L'identifiant croissant départage les prix identiques ; LIMIT est appliqué en dernier."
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
    "On ne sélectionne que city afin que les villes répétées soient fusionnées, sans ajouter de colonne qui distinguerait les clients."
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
    "Le motif a% correspond à un nom commençant par a, même s'il ne contient qu'un seul caractère. LOWER explicite la comparaison de casse ASCII."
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
    "IS NULL sélectionne uniquement les clients sans email renseigné. Une comparaison email = NULL ne donnerait pas le résultat attendu."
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
    "Les catégories autorisées et l'intervalle de prix sont deux conditions simultanées. Les prix de 10 et 50 sont inclus."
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
    "WHERE filtre les commandes avant l'agrégation. COUNT(*) produit une unique valeur, même en l'absence de commandes payées."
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
    "Le filtre conserve seulement les paiements. COALESCE transforme la somme NULL d'un ensemble vide en zéro sans modifier les sommes existantes."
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
    "Chaque catégorie présente produit une ligne. AVG calcule le prix moyen à l'intérieur du groupe et ROUND applique l'arrondi demandé."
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
    "On compte toutes les commandes de chaque client, puis on élimine les groupes de moins de deux commandes. Un WHERE sur COUNT(*) serait inadapté."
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
    "Chaque commande référence un client par customer_id. La jointure retrouve son nom sans faire un produit cartésien."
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
    "On part de tous les clients puis on ne garde que ceux dont aucune commande n'a été trouvée. o.id ne peut pas être NULL pour une vraie commande."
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
    "Le LEFT JOIN inclut les clients sans commande. Le regroupement par id et nom préserve les clients distincts, et COUNT(o.id) retourne zéro lorsqu'il n'y a pas de commande."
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
    "On part des lignes de commande, et non des commandes seules. La jointure récupère le nom du produit sans perdre la quantité associée."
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
    "La moyenne est calculée sur tous les produits, pas seulement sur les produits retenus. Le filtre strictement supérieur exclut ceux exactement à la moyenne."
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
    "La sous-requête est reliée au client courant et filtre les commandes payées. EXISTS conserve une seule ligne par client, même avec plusieurs commandes correspondantes."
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
    "Le seuil de 100 est inclus dans large. Chaque commande conserve son identifiant et reçoit exactement une étiquette."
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
    "La CTE filtre puis agrège les paiements par client. La requête finale applique le seuil sur le total calculé. HAVING serait également possible."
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
    "Le classement repart à 1 pour chaque catégorie et le prix décroît. Il ne faut pas ajouter id dans l'ordre de la fenêtre, car cela empêcherait les égalités de partager un rang."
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
    "On filtre les paiements avant le calcul cumulatif. La fenêtre additionne les montants depuis le premier id jusqu'à la commande courante. Le tri final rend le résultat déterministe."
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
    "La jointure externe garde tous les clients. Le filtre de statut dans ON limite les commandes associées sans éliminer les clients sans paiement. COALESCE et le tri final traitent les absences et les égalités."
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
    "NOT EXISTS teste chaque produit indépendamment. Il exclut tout produit ayant une ligne de commande et ne dépend pas du statut."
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
    "Le prix vient de products et la quantité de order_items. Le regroupement par commande additionne les sous-totaux calculés, indépendamment de orders.total."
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
    "ROW_NUMBER numérote chaque partition par date décroissante puis id décroissant. La CTE rend possible un filtre sur la position calculée."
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
    "Les jointures rapprochent les trois tables. WHERE conserve les commandes payées, HAVING filtre les quantités agrégées et ORDER BY applique les deux critères demandés."
  ],
  [
    "Pagination",
    "Bases",
    "Retourne les noms des deux produits de la deuxième page, en triant les produits par id croissant.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Détermine combien de produits appartiennent à la première page.",
    "SELECT name\nFROM products\nORDER BY id\nLIMIT 2 OFFSET 2;",
    "Débutant",
    [
      "Détermine combien de produits appartiennent à la première page.",
      "Le tri doit être stable et précéder la pagination.",
      "Utilise ORDER BY id, LIMIT 2 et un OFFSET égal à la taille de la première page."
    ],
    "Le tri fixe l'ordre des produits. OFFSET 2 saute les deux premiers, LIMIT 2 conserve les deux suivants."
  ],
  [
    "Conditions alternatives",
    "Filtres",
    "Retourne les id des commandes annulées ou en attente dont le total est au moins 50.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Les deux statuts possibles forment une alternative.",
    "SELECT id\nFROM orders\nWHERE (status = 'cancelled' OR status = 'pending')\n  AND total >= 50;",
    "Débutant",
    [
      "Les deux statuts possibles forment une alternative.",
      "Le seuil s'applique aux deux statuts.",
      "Groupe l'alternative avec des parenthèses ou utilise IN."
    ],
    "Les parenthèses garantissent que le seuil s'applique à chacun des statuts."
  ],
  [
    "Dates et périodes",
    "Fonctions SQL",
    "Retourne id et mois au format YYYY-MM des commandes de janvier 2026.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Les dates sont dans created_at.",
    "SELECT id, strftime('%Y-%m', created_at) AS month\nFROM orders\nWHERE created_at >= '2026-01-01'\n  AND created_at < '2026-02-01';",
    "Intermédiaire",
    [
      "Les dates sont dans created_at.",
      "Définis le début de janvier et le début du mois suivant.",
      "Filtre avec un intervalle semi-ouvert et utilise strftime pour le mois."
    ],
    "Les bornes ISO excluent février. strftime produit une représentation homogène du mois."
  ],
  [
    "Statistiques et comptage distinct",
    "Agrégations",
    "Retourne catégorie, nombre de produits, prix minimal et prix maximal, pour chaque catégorie.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Une ligne par catégorie.",
    "SELECT category, COUNT(*) AS product_count,\n       MIN(price) AS min_price, MAX(price) AS max_price\nFROM products\nGROUP BY category;",
    "Intermédiaire",
    [
      "Une ligne par catégorie.",
      "Les quatre colonnes demandées sont une clé de groupe et trois agrégats.",
      "Regroupe par category et utilise COUNT(*), MIN(price), MAX(price)."
    ],
    "Les trois fonctions agrègent les produits de chaque catégorie sans fusionner les catégories."
  ],
  [
    "Nombre de clients par ville",
    "Agrégations",
    "Retourne le nombre de villes distinctes et le nombre d'emails renseignés parmi tous les clients, dans cet ordre.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Deux agrégats globaux sont nécessaires.",
    "SELECT COUNT(DISTINCT city), COUNT(email)\nFROM customers;",
    "Intermédiaire",
    [
      "Deux agrégats globaux sont nécessaires.",
      "Les villes répétées ne doivent compter qu'une fois.",
      "Utilise COUNT(DISTINCT city) et COUNT(email), sans GROUP BY."
    ],
    "Les villes sont dédupliquées, les emails NULL sont exclus et le résultat contient une seule ligne."
  ],
  [
    "Combiner des résultats",
    "Opérations ensemblistes",
    "Retourne toutes les valeurs distinctes apparaissant soit comme ville de client, soit comme catégorie de produit, dans une seule colonne.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Les valeurs viennent de deux tables indépendantes.",
    "SELECT city FROM customers\nUNION\nSELECT category FROM products;",
    "Intermédiaire",
    [
      "Les valeurs viennent de deux tables indépendantes.",
      "Chaque requête doit produire une seule colonne.",
      "Combine les deux SELECT avec UNION, et non JOIN."
    ],
    "UNION réalise l'union des deux ensembles sans chercher à associer les lignes entre elles."
  ],
  [
    "Intersection de clients",
    "Opérations ensemblistes",
    "Retourne les id des clients ayant à la fois une commande payée et une commande en attente.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Construis un ensemble de clients payés.",
    "SELECT customer_id FROM orders WHERE status = 'paid'\nINTERSECT\nSELECT customer_id FROM orders WHERE status = 'pending';",
    "Intermédiaire",
    [
      "Construis un ensemble de clients payés.",
      "Construis un second ensemble de clients en attente.",
      "Combine leurs identifiants avec INTERSECT."
    ],
    "L'intersection vérifie les deux conditions sur des commandes potentiellement différentes."
  ],
  [
    "Exclusion d'un ensemble",
    "Opérations ensemblistes",
    "Retourne les id des clients n'ayant aucune commande payée, y compris ceux sans commande.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Pars de tous les clients.",
    "SELECT id FROM customers\nEXCEPT\nSELECT customer_id FROM orders WHERE status = 'paid';",
    "Intermédiaire",
    [
      "Pars de tous les clients.",
      "Identifie les clients ayant au moins un paiement.",
      "Retire le second ensemble du premier."
    ],
    "La différence inclut les clients sans commande et ceux ayant uniquement des commandes non payées."
  ],
  [
    "Produit cartésien",
    "Jointures",
    "Retourne le nom de chaque client associé à chaque catégorie de produit distincte.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Les catégories doivent être uniques.",
    "SELECT c.name, p.category\nFROM customers AS c\nCROSS JOIN (SELECT DISTINCT category FROM products) AS p;",
    "Intermédiaire",
    [
      "Les catégories doivent être uniques.",
      "Il n'existe pas de clé de jointure entre une ville et une catégorie.",
      "Utilise CROSS JOIN avec une sous-requête DISTINCT category."
    ],
    "La sous-requête évite les répétitions de catégories ; CROSS JOIN produit toutes les combinaisons demandées."
  ],
  [
    "Auto-jointure",
    "Jointures",
    "Retourne les couples de noms de clients vivant dans la même ville. Chaque paire doit apparaître une seule fois, le client au plus petit id en premier.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Utilise customers deux fois avec deux alias.",
    "SELECT a.name, b.name\nFROM customers AS a\nJOIN customers AS b ON a.city = b.city AND a.id < b.id;",
    "Intermédiaire",
    [
      "Utilise customers deux fois avec deux alias.",
      "Compare les villes.",
      "Ajoute une inégalité stricte entre les identifiants."
    ],
    "La condition a.id < b.id exclut les auto-paires et les doublons inversés."
  ],
  [
    "Écart entre commandes",
    "Fonctions fenêtre",
    "Retourne id et différence entre le montant de chaque commande et le montant de la commande précédente du même client (par id croissant). Pour la première commande, retourne NULL.",
    "-- Écris ta requête SQL ici\n",
    "",
    "La commande précédente dépend du client.",
    "SELECT id, total - LAG(total) OVER (\n    PARTITION BY customer_id ORDER BY id\n) AS difference\nFROM orders;",
    "Avancé",
    [
      "La commande précédente dépend du client.",
      "Ordonne chaque partition par id.",
      "Soustrais LAG(total) au montant courant."
    ],
    "LAG retourne NULL pour la première ligne de chaque partition ; la soustraction conserve ce NULL."
  ],
  [
    "Suite récursive",
    "SQL avancé",
    "Retourne les entiers de 1 à 10 dans l'ordre croissant, dans une seule colonne.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Commence par la valeur 1.",
    "WITH RECURSIVE numbers(n) AS (\n    SELECT 1\n    UNION ALL\n    SELECT n + 1 FROM numbers WHERE n < 10\n)\nSELECT n FROM numbers ORDER BY n;",
    "Intermédiaire",
    [
      "Commence par la valeur 1.",
      "Chaque itération ajoute 1 à la valeur précédente.",
      "Arrête la récursion lorsque la valeur atteint 10, puis trie."
    ],
    "La condition n < 10 autorise la création de 10 puis empêche toute itération supplémentaire."
  ],
  [
    "Insérer un client",
    "Écriture des données",
    "Insère le client id 1000, nom Nora, ville Lille, email NULL. Ne modifie aucune autre ligne.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Identifie les quatre colonnes.",
    "INSERT INTO customers (id, name, city, email)\nVALUES (1000, 'Nora', 'Lille', NULL);",
    "Débutant",
    [
      "Identifie les quatre colonnes.",
      "Respecte les types et la clé primaire.",
      "Utilise INSERT INTO customers (...) VALUES (...)."
    ],
    "L'insertion utilise des colonnes explicites et ne modifie aucun enregistrement existant."
  ],
  [
    "Mettre à jour un tarif",
    "Écriture des données",
    "Augmente de 10 % les prix des produits tech, arrondis à deux décimales. Ne modifie pas les autres produits.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Filtre uniquement la catégorie tech.",
    "UPDATE products\nSET price = ROUND(price * 1.10, 2)\nWHERE category = 'tech';",
    "Débutant",
    [
      "Filtre uniquement la catégorie tech.",
      "Une augmentation de 10 % multiplie le prix par 1,10.",
      "Utilise UPDATE, SET et WHERE avec ROUND."
    ],
    "La condition limite l'écriture à tech et ROUND conserve deux décimales."
  ],
  [
    "Supprimer des lignes ciblées",
    "Écriture des données",
    "Supprime les clients dont l'email est NULL et qui n'ont aucune commande. Ne modifie aucune autre ligne.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Les deux conditions doivent être vraies.",
    "DELETE FROM customers\nWHERE email IS NULL\n  AND NOT EXISTS (\n      SELECT 1 FROM orders WHERE orders.customer_id = customers.id\n  );",
    "Débutant",
    [
      "Les deux conditions doivent être vraies.",
      "Vérifie l'absence de commandes pour chaque client.",
      "Combine IS NULL et NOT EXISTS dans DELETE."
    ],
    "Les clients sans email mais possédant une commande restent présents. Les autres tables sont inchangées."
  ],
  [
    "Créer une table relationnelle",
    "Modélisation et contraintes",
    "Crée addresses avec, dans cet ordre : id INTEGER clé primaire, customer_id INTEGER NOT NULL référençant customers(id), city TEXT NOT NULL. Laisse la table vide.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Définis les trois colonnes dans l'ordre.",
    "CREATE TABLE addresses (\n    id INTEGER PRIMARY KEY,\n    customer_id INTEGER NOT NULL REFERENCES customers(id),\n    city TEXT NOT NULL\n);",
    "Intermédiaire",
    [
      "Définis les trois colonnes dans l'ordre.",
      "Attribue les types et contraintes demandés.",
      "Ajoute REFERENCES customers(id) à customer_id."
    ],
    "Une adresse appartient à un client existant. Plusieurs adresses peuvent référencer le même client."
  ],
  [
    "Contraintes métier",
    "Modélisation et contraintes",
    "Crée coupons avec code TEXT PRIMARY KEY NOT NULL, rate INTEGER NOT NULL CHECK(rate BETWEEN 0 AND 100). Laisse la table vide.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Le code identifie le coupon.",
    "CREATE TABLE coupons (\n    code TEXT PRIMARY KEY NOT NULL,\n    rate INTEGER NOT NULL CHECK (rate BETWEEN 0 AND 100)\n);",
    "Intermédiaire",
    [
      "Le code identifie le coupon.",
      "Le taux doit être non nul et borné.",
      "Définis PRIMARY KEY NOT NULL et CHECK sur rate."
    ],
    "Les contraintes protègent l'intégrité même si plusieurs applications écrivent dans la base."
  ],
  [
    "Modifier le schéma",
    "Modélisation et contraintes",
    "Ajoute à products une colonne stock INTEGER NOT NULL DEFAULT 0, sans toucher aux autres colonnes ni aux données.",
    "-- Écris ta requête SQL ici\n",
    "",
    "La table existe déjà.",
    "ALTER TABLE products\nADD COLUMN stock INTEGER NOT NULL DEFAULT 0;",
    "Intermédiaire",
    [
      "La table existe déjà.",
      "Il faut ajouter, pas recréer, une colonne.",
      "Utilise ALTER TABLE products ADD COLUMN avec type, NOT NULL et DEFAULT."
    ],
    "Les produits existants obtiennent un stock de zéro. Le schéma conserve les autres colonnes."
  ],
  [
    "Créer une vue",
    "Vues et performance",
    "Crée une vue paid_orders contenant id, customer_id et total des commandes payées, dans cet ordre.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Définis la requête qui représente les paiements.",
    "CREATE VIEW paid_orders AS\nSELECT id, customer_id, total\nFROM orders\nWHERE status = 'paid';",
    "Intermédiaire",
    [
      "Définis la requête qui représente les paiements.",
      "Les trois colonnes doivent conserver leurs noms.",
      "Préfixe la requête par CREATE VIEW paid_orders AS."
    ],
    "La vue centralise le filtre et peut être interrogée comme une table."
  ],
  [
    "Créer un index composé",
    "Vues et performance",
    "Crée un index non unique idx_orders_customer_date sur orders(customer_id, created_at), dans cet ordre.",
    "-- Écris ta requête SQL ici\n",
    "",
    "L'index ne doit pas imposer l'unicité.",
    "CREATE INDEX idx_orders_customer_date\nON orders (customer_id, created_at);",
    "Intermédiaire",
    [
      "L'index ne doit pas imposer l'unicité.",
      "L'identifiant client doit être la première colonne.",
      "Utilise CREATE INDEX ... ON orders(customer_id, created_at)."
    ],
    "L'index peut faciliter les requêtes filtrant par client puis date. Il ne change pas les données."
  ],
  [
    "Transaction et annulation",
    "Transactions",
    "Dans une transaction, augmente temporairement tous les prix de 5, puis retourne id et prix temporaires par id croissant. Annule la transaction. Les données finales doivent être identiques à leur état initial.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Le résultat temporaire doit être lu avant l'annulation.",
    "BEGIN;\nUPDATE products SET price = price + 5;\nSELECT id, price FROM products ORDER BY id;\nROLLBACK;",
    "Avancé",
    [
      "Le résultat temporaire doit être lu avant l'annulation.",
      "Encadre la modification avec une transaction.",
      "Fais BEGIN, UPDATE, SELECT ordonné, ROLLBACK."
    ],
    "La lecture voit les prix temporaires. ROLLBACK restaure les données initiales sans supprimer la sortie déjà lue."
  ],
  [
    "Mise à jour atomique",
    "Transactions",
    "Dans une transaction, insère un produit id 1000, nom Kit, catégorie tech, prix 25, puis augmente de 5 son prix. Valide les deux opérations. Ne modifie rien d'autre.",
    "-- Écris ta requête SQL ici\n",
    "",
    "L'insertion doit précéder la mise à jour.",
    "BEGIN;\nINSERT INTO products (id, name, category, price)\nVALUES (1000, 'Kit', 'tech', 25);\nUPDATE products SET price = price + 5 WHERE id = 1000;\nCOMMIT;",
    "Avancé",
    [
      "L'insertion doit précéder la mise à jour.",
      "Cible uniquement l'identifiant 1000.",
      "Encadre les écritures par BEGIN et COMMIT."
    ],
    "Le produit final coûte 30. La transaction regroupe les deux écritures ; le test vérifie l'état final et qu'aucune transaction n'est restée ouverte."
  ],
  [
    "Insertion ou mise à jour",
    "Écriture des données",
    "Pour chaque jeu de données, insère le produit id 1 avec nom Adaptateur, catégorie tech, prix 35 s'il n'existe pas. S'il existe, modifie uniquement son prix à 35.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Le produit 1 existe dans certains jeux mais pas dans d'autres.",
    "INSERT INTO products (id, name, category, price)\nVALUES (1, 'Adaptateur', 'tech', 35)\nON CONFLICT(id) DO UPDATE SET price = excluded.price;",
    "Débutant",
    [
      "Le produit 1 existe dans certains jeux mais pas dans d'autres.",
      "La clé primaire sert à détecter le conflit.",
      "Utilise INSERT ... ON CONFLICT(id) DO UPDATE SET price = excluded.price."
    ],
    "Le nom et la catégorie d'un produit déjà présent restent inchangés. L'insertion complète est effectuée s'il est absent."
  ],
  [
    "Rapport mensuel",
    "Défis libres",
    "Retourne mois YYYY-MM, nombre de commandes payées et somme de leurs montants. Une ligne par mois comportant un paiement, triée chronologiquement.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Le mois doit être calculé à partir de created_at.",
    "SELECT strftime('%Y-%m', created_at) AS month,\n       COUNT(*) AS payments, SUM(total) AS revenue\nFROM orders\nWHERE status = 'paid'\nGROUP BY strftime('%Y-%m', created_at)\nORDER BY month;",
    "Avancé",
    [
      "Le mois doit être calculé à partir de created_at.",
      "Filtre les commandes avant de les regrouper.",
      "Agrège par mois avec COUNT et SUM, puis trie."
    ],
    "Le regroupement par année et mois évite de mélanger les mois de différentes années."
  ],
  [
    "Clients les plus actifs",
    "Défis libres",
    "Retourne id, nom et nombre de commandes des clients ayant le plus grand nombre de commandes parmi tous les clients. Inclus les égalités et les clients sans commande si aucun client n'a commandé.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Calcule d'abord le nombre de commandes de chaque client.",
    "WITH totals AS (\n    SELECT c.id, c.name, COUNT(o.id) AS amount\n    FROM customers AS c\n    LEFT JOIN orders AS o ON o.customer_id = c.id\n    GROUP BY c.id, c.name\n)\nSELECT id, name, amount FROM totals\nWHERE amount = (SELECT MAX(amount) FROM totals);",
    "Avancé",
    [
      "Calcule d'abord le nombre de commandes de chaque client.",
      "Le maximum doit inclure les clients à zéro.",
      "Compare chaque total au maximum global des totaux."
    ],
    "La CTE inclut les clients sans commande ; le filtre sur le maximum conserve toutes les égalités."
  ],
  [
    "Nettoyage transactionnel",
    "Défis libres",
    "Dans une transaction, remplace le statut pending par cancelled pour les commandes dont total est strictement inférieur à 60. Retourne ensuite id et statut de toutes les commandes par id croissant, puis valide les changements.",
    "-- Écris ta requête SQL ici\n",
    "",
    "Repère le sous-ensemble exact des commandes à modifier.",
    "BEGIN;\nUPDATE orders SET status = 'cancelled'\nWHERE status = 'pending' AND total < 60;\nSELECT id, status FROM orders ORDER BY id;\nCOMMIT;",
    "Avancé",
    [
      "Repère le sous-ensemble exact des commandes à modifier.",
      "Une lecture après la mise à jour permet de contrôler le résultat.",
      "Encadre UPDATE et SELECT avec une transaction validée."
    ],
    "Le filtre protège les autres commandes ; le résultat affiche l'état après modification et la transaction est fermée."
  ]
];
export const sqlConcepts: [string,string][] = [
  [
    "Sélection de colonnes",
    "Une table représente une collection d'enregistrements : une ligne par entité, une colonne par propriété. SELECT * lit toutes les colonnes ; SELECT x, y choisit seulement x et y dans cet ordre. FROM désigne la table. Exemple : SELECT id, total FROM orders; Un alias AS permet de renommer une colonne sans modifier la table. Sans ORDER BY, l'ordre des lignes n'est pas garanti."
  ],
  [
    "Filtrer les produits",
    "WHERE évalue une condition pour chaque ligne. Les opérateurs =, <>, <, <=, >, >= comparent les valeurs ; seules les conditions vraies sont conservées. Exemple : SELECT id FROM orders WHERE total < 10; Les valeurs numériques ne nécessitent pas d'apostrophes. Attention à la différence entre > et >=."
  ],
  [
    "Conditions multiples",
    "AND exige que les deux conditions soient vraies ; OR exige au moins une condition vraie ; NOT inverse une condition. AND est prioritaire sur OR : utilise des parenthèses lorsque tu combines les deux. Exemple : WHERE (status = 'paid' OR status = 'pending') AND total > 10. Les chaînes SQL utilisent des apostrophes."
  ],
  [
    "Tri et limite",
    "ORDER BY s'applique au résultat : ASC signifie croissant, DESC décroissant. On peut enchaîner des critères : ORDER BY city ASC, id DESC. LIMIT 3 conserve au maximum trois lignes après tri ; OFFSET permet de sauter des lignes. Sans critère de départage, les égalités peuvent être indéterminées."
  ],
  [
    "Valeurs uniques",
    "DISTINCT élimine les doublons de la combinaison de colonnes projetées. Exemple : SELECT DISTINCT status FROM orders; SELECT DISTINCT city, name déduplique les paires et non les villes seules. Il ne faut pas supposer que le résultat est trié."
  ],
  [
    "Recherche de texte",
    "LIKE utilise des motifs : % représente zéro ou plusieurs caractères ; _ représente exactement un caractère. Exemple : WHERE name LIKE '%on%' cherche on n'importe où. LOWER transforme les lettres ASCII en minuscules dans SQLite ; le traitement Unicode dépend de la collation et des extensions."
  ],
  [
    "Valeurs manquantes",
    "NULL représente une valeur inconnue ou absente, pas la chaîne vide ni zéro. SQL utilise une logique à trois valeurs : une comparaison avec NULL donne généralement UNKNOWN. IS NULL et IS NOT NULL permettent de vérifier l'absence. Exemple : WHERE email IS NOT NULL."
  ],
  [
    "Intervalle et catégories",
    "IN est équivalent à une liste d'alternatives : category IN ('x','y'). BETWEEN 5 AND 8 inclut 5 et 8. Les parenthèses sont importantes lorsque OR et AND sont mélangés. Exemple : WHERE status IN ('paid','pending') AND total BETWEEN 10 AND 100."
  ],
  [
    "Compter des lignes",
    "Les fonctions d'agrégation résument plusieurs lignes. COUNT(*) compte toutes les lignes ; COUNT(colonne) ne compte pas les NULL ; COUNT(DISTINCT colonne) compte les valeurs non nulles distinctes. Sur une table vide COUNT(*) vaut 0. Exemple : SELECT COUNT(email) FROM customers;"
  ],
  [
    "Chiffre d'affaires",
    "SUM additionne les valeurs non nulles et retourne NULL en l'absence de valeur. COALESCE(a,b) retourne la première valeur non NULL. Exemple : SELECT COALESCE(SUM(quantity), 0) FROM order_items; Pour une somme métier, zéro est souvent le résultat attendu quand aucun enregistrement ne correspond."
  ],
  [
    "Moyenne par catégorie",
    "GROUP BY forme un groupe par combinaison de colonnes. AVG, MIN, MAX et SUM calculent une valeur par groupe. ROUND(x, 2) arrondit à deux décimales. Exemple : SELECT status, MAX(total) FROM orders GROUP BY status; Évite de sélectionner des colonnes non agrégées qui ne figurent pas dans GROUP BY."
  ],
  [
    "Filtrer des groupes",
    "Ordre logique simplifié : FROM/JOIN, WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, LIMIT. WHERE filtre les lignes d'entrée ; HAVING filtre les groupes après calcul des agrégats. Exemple : GROUP BY city HAVING COUNT(*) > 3."
  ],
  [
    "Relier clients et commandes",
    "Une clé primaire identifie une ligne ; une clé étrangère référence une ligne d'une autre table. INNER JOIN ne garde que les correspondances. ON précise la relation. Les alias c et o évitent les ambiguïtés de noms de colonnes. Exemple : FROM order_items AS i JOIN products AS p ON i.product_id = p.id."
  ],
  [
    "Clients sans commande",
    "LEFT JOIN conserve les lignes de la table gauche même lorsqu'aucune ligne droite ne correspond. Les colonnes de droite sont alors NULL. Le filtre sur une colonne non nullable de droite identifie les absences. Attention : un WHERE sur une valeur de droite peut annuler l'effet du LEFT JOIN."
  ],
  [
    "Commandes par client",
    "Dans une jointure externe, une ligne sans correspondance existe malgré tout. COUNT(*) la compterait ; COUNT(o.id) l'ignore car o.id est NULL. GROUP BY doit utiliser l'identifiant du client pour ne pas fusionner deux homonymes."
  ],
  [
    "Détails de commande",
    "Une relation plusieurs-à-plusieurs utilise une table intermédiaire. Une commande contient plusieurs produits, et un produit peut appartenir à plusieurs commandes. order_items contient une ligne par couple commande-produit. La jointure sur product_id permet d'accéder au nom et au prix du produit."
  ],
  [
    "Au-dessus de la moyenne",
    "Une sous-requête scalaire produit une seule valeur utilisable comme une expression. Exemple : SELECT id FROM orders WHERE total = (SELECT MAX(total) FROM orders); Si la moyenne porte sur une table vide, elle vaut NULL. La comparaison ne sélectionnera alors aucune ligne."
  ],
  [
    "Existence d'une commande",
    "EXISTS est vrai si la sous-requête trouve au moins une ligne. SELECT 1 est conventionnel : seules les correspondances importent. Une sous-requête corrélée référence la ligne externe. NOT EXISTS teste l'absence et évite les pièges de NOT IN avec NULL."
  ],
  [
    "Catégoriser un montant",
    "CASE évalue des conditions dans l'ordre et produit une valeur. Syntaxe : CASE WHEN condition THEN valeur ELSE autre_valeur END. Exemple : CASE WHEN email IS NULL THEN 'missing' ELSE 'known' END. CASE n'élimine aucune ligne à lui seul."
  ],
  [
    "CTE : synthèse client",
    "Une CTE est un résultat intermédiaire nommé, défini par WITH nom AS (...). Elle rend une requête complexe plus lisible. Plusieurs CTE peuvent être séparées par une virgule. Une CTE n'est pas une table persistante. Exemple : WITH paid AS (SELECT * FROM orders WHERE status='paid') SELECT COUNT(*) FROM paid;"
  ],
  [
    "Classement des produits",
    "Les fonctions fenêtre conservent une ligne par enregistrement, contrairement à GROUP BY. ROW_NUMBER numérote les lignes ; RANK partage un rang mais laisse des trous ; DENSE_RANK partage un rang sans trou. Pour les prix 50,50,20, DENSE_RANK donne 1,1,2. PARTITION BY sépare les groupes."
  ],
  [
    "Total cumulatif",
    "OVER définit la fenêtre de calcul. PARTITION BY peut séparer des groupes ; ORDER BY définit leur ordre interne. ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW inclut toutes les lignes précédentes et la ligne courante. L'ORDER BY externe reste nécessaire pour garantir l'ordre d'affichage."
  ],
  [
    "Rapport commercial",
    ""
  ],
  [
    "Produits non vendus",
    ""
  ],
  [
    "Panier reconstitué",
    ""
  ],
  [
    "Dernière commande",
    ""
  ],
  [
    "Meilleures catégories",
    ""
  ],
  [
    "Pagination",
    "LIMIT n OFFSET k ignore les k premières lignes puis retourne au maximum n lignes. La page 1 commence à OFFSET 0. Exemple : LIMIT 5 OFFSET 10 pour la troisième page de cinq lignes."
  ],
  [
    "Conditions alternatives",
    "OR permet plusieurs possibilités. AND est prioritaire sur OR ; les parenthèses rendent les conditions explicites. NOT inverse un prédicat sous réserve des règles de NULL."
  ],
  [
    "Dates et périodes",
    "SQLite accepte les dates ISO 8601 sous forme de texte. strftime('%Y-%m', date) extrait l'année et le mois. Un intervalle semi-ouvert >= début et < fin évite de perdre des heures du dernier jour."
  ],
  [
    "Statistiques et comptage distinct",
    "MIN et MAX ignorent NULL. COUNT(*) compte les lignes ; COUNT(DISTINCT x) compte les valeurs distinctes non nulles. Exemple : SELECT COUNT(DISTINCT city) FROM customers;"
  ],
  [
    "Nombre de clients par ville",
    "COUNT(DISTINCT x) compte les valeurs uniques non NULL ; COUNT(x) compte toutes les valeurs non NULL, même répétées."
  ],
  [
    "Combiner des résultats",
    "UNION combine les résultats et supprime les doublons ; UNION ALL les conserve. INTERSECT garde les valeurs communes ; EXCEPT celles du premier résultat absentes du second. Les requêtes doivent retourner le même nombre de colonnes."
  ],
  [
    "Intersection de clients",
    "INTERSECT conserve les lignes présentes dans les deux résultats, sans doublons. Chaque SELECT peut filtrer indépendamment les mêmes tables."
  ],
  [
    "Exclusion d'un ensemble",
    "EXCEPT calcule une différence d'ensembles : les lignes du premier SELECT absentes du deuxième. NOT EXISTS est une autre approche possible."
  ],
  [
    "Produit cartésien",
    "CROSS JOIN crée toutes les combinaisons de lignes. Si A contient m lignes et B n lignes, le résultat en contient m × n. Il faut dédupliquer les catégories avant la jointure."
  ],
  [
    "Auto-jointure",
    "Une auto-jointure utilise deux alias de la même table. Une condition sur les identifiants permet d'éviter de comparer une ligne à elle-même et de répéter les couples."
  ],
  [
    "Écart entre commandes",
    "LAG(x) OVER (...) accède à une valeur de la ligne précédente dans une fenêtre. LEAD accède à la suivante. PARTITION BY empêche de mélanger les clients."
  ],
  [
    "Suite récursive",
    "WITH RECURSIVE utilise une valeur initiale, puis une partie récursive reliée par UNION ALL. Une condition d'arrêt est indispensable pour éviter une récursion sans fin."
  ],
  [
    "Insérer un client",
    "INSERT INTO table (colonnes) VALUES (valeurs) ajoute des lignes. Nommer les colonnes évite de dépendre de l'ordre physique. Une clé primaire doit être unique. NULL n'est pas une chaîne."
  ],
  [
    "Mettre à jour un tarif",
    "UPDATE table SET colonne = expression WHERE condition modifie les lignes ciblées. Sans WHERE, toutes les lignes sont concernées. En production, vérifie d'abord le périmètre avec SELECT."
  ],
  [
    "Supprimer des lignes ciblées",
    "DELETE FROM table WHERE condition supprime des lignes. Les clés étrangères empêchent certaines suppressions incohérentes. NOT EXISTS vérifie qu'aucune ligne dépendante ne correspond."
  ],
  [
    "Créer une table relationnelle",
    "CREATE TABLE définit le schéma. PRIMARY KEY identifie une ligne ; NOT NULL impose une valeur ; REFERENCES garantit l'existence de la ligne parente quand les clés étrangères sont activées. Une relation un-à-plusieurs utilise une clé étrangère non unique."
  ],
  [
    "Contraintes métier",
    "CHECK impose un prédicat à chaque ligne. UNIQUE interdit les doublons ; PRIMARY KEY est une clé unique. NOT NULL est nécessaire pour exclure les valeurs absentes, notamment avec CHECK qui peut accepter UNKNOWN."
  ],
  [
    "Modifier le schéma",
    "ALTER TABLE ... ADD COLUMN ajoute une colonne à une table existante. DEFAULT définit une valeur de secours. Les capacités de modification du schéma varient selon le SGBD. En production, les changements se font via des migrations."
  ],
  [
    "Créer une vue",
    "Une vue est une requête SELECT enregistrée sous un nom. CREATE VIEW nom AS SELECT ... ne copie pas les lignes : les lectures reflètent les données sous-jacentes. Une vue n'est pas un index."
  ],
  [
    "Créer un index composé",
    "Un index accélère certaines recherches et jointures, au prix d'espace et de maintenance lors des écritures. L'ordre des colonnes d'un index composé compte. EXPLAIN QUERY PLAN permet d'observer les choix de SQLite ; un index n'est pas forcément utilisé."
  ],
  [
    "Transaction et annulation",
    "BEGIN ouvre une transaction ; COMMIT valide ; ROLLBACK annule les écritures depuis BEGIN. L'atomicité signifie qu'un ensemble d'opérations est validé ou annulé ensemble. SQLite n'autorise pas les transactions BEGIN imbriquées ; SAVEPOINT permet des points de restauration."
  ],
  [
    "Mise à jour atomique",
    "Une transaction regroupe plusieurs écritures. COMMIT rend les changements définitifs dans la base ; ROLLBACK permet de les annuler en cas d'erreur. En application, le code doit traiter les exceptions et décider de l'annulation."
  ],
  [
    "Insertion ou mise à jour",
    "SQLite et PostgreSQL disposent de ON CONFLICT ... DO UPDATE. excluded.colonne représente la valeur proposée par l'insertion. Un conflit doit viser une contrainte unique ou une clé primaire. La syntaxe MySQL est différente."
  ],
  [
    "Rapport mensuel",
    ""
  ],
  [
    "Clients les plus actifs",
    ""
  ],
  [
    "Nettoyage transactionnel",
    ""
  ]
];
export const sqlOrdered: boolean[] = [false,false,false,true,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,true,true,false,false,false,true,true,false,false,false,false,false,false,false,false,false,false,true,false,false,false,false,false,false,false,false,true,false,false,true,false,true];
export const sqlTrainingCount = 45;
export const sqlMutationProbes: Record<number,string[]> = {
  "39": [],
  "40": [],
  "41": [],
  "42": [
    "PRAGMA table_info(addresses)",
    "PRAGMA foreign_key_list(addresses)",
    "SELECT * FROM addresses"
  ],
  "43": [
    "PRAGMA table_info(coupons)",
    "SELECT * FROM coupons"
  ],
  "44": [
    "PRAGMA table_info(products)"
  ],
  "45": [
    "PRAGMA table_info(paid_orders)",
    "SELECT * FROM paid_orders ORDER BY id",
    "SELECT type FROM sqlite_master WHERE name='paid_orders'"
  ],
  "46": [
    "PRAGMA index_info(idx_orders_customer_date)",
    "SELECT name, \"unique\", partial FROM pragma_index_list('orders') WHERE name='idx_orders_customer_date'"
  ],
  "47": [],
  "48": [],
  "49": [],
  "52": []
};
export const sqlConstraintChecks: Record<number,{sql:string;ok:boolean;skipEmpty?:boolean}[]> = {
  "42": [
    {
      "sql": "INSERT INTO addresses VALUES (1,999999,'Lyon')",
      "ok": false
    },
    {
      "sql": "INSERT INTO addresses VALUES (1,NULL,'Lyon')",
      "ok": false
    },
    {
      "sql": "INSERT INTO addresses SELECT 1,id,NULL FROM customers LIMIT 1",
      "ok": false,
      "skipEmpty": true
    }
  ],
  "43": [
    {
      "sql": "INSERT INTO coupons VALUES ('valid',50)",
      "ok": true
    },
    {
      "sql": "INSERT INTO coupons VALUES ('invalid',101)",
      "ok": false
    },
    {
      "sql": "INSERT INTO coupons VALUES ('negative',-1)",
      "ok": false
    },
    {
      "sql": "INSERT INTO coupons VALUES ('missing',NULL)",
      "ok": false
    },
    {
      "sql": "INSERT INTO coupons VALUES ('valid',30)",
      "ok": false
    }
  ]
};
