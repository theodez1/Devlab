export const concepts: readonly (readonly [string,string])[] = [
  [
    "Entiers et bornes",
    "Un entier (int) représente un nombre sans partie décimale. Une borne inclusive fait partie de l’intervalle.\n\nrange(start, stop) représente une suite d’entiers dont stop est exclu. Exemple : list(range(2, 5)) donne [2, 3, 4]. Une boucle for parcourt une séquence. Un accumulateur est une variable qui conserve un résultat intermédiaire. Une somme vide vaut 0."
  ],
  [
    "Doublons et ordre",
    "Un doublon est une valeur déjà rencontrée. Conserver l’ordre signifie garder la première apparition de chaque valeur.\n\nUne liste conserve l’ordre et peut contenir plusieurs fois une valeur. Un set contient des valeurs uniques, mais ne garantit pas l’ordre d’insertion. Le test in vérifie l’appartenance. Exemple : 4 in [2, 4] vaut True. Les éléments hachables, comme les entiers et chaînes, peuvent être des clés de dictionnaire."
  ],
  [
    "Dictionnaire",
    "Un dict associe une clé unique à une valeur. Exemple : {'Paris': 75}. Une fréquence est un nombre d’occurrences.\n\nstr.split() sans argument découpe une chaîne sur les espaces blancs. Exemple : 'un deux'.split() donne ['un', 'deux']. dict.get(clé, défaut) retourne une valeur de secours si la clé est absente. Une affectation d[clé] = valeur ajoute ou modifie une entrée."
  ],
  [
    "Palindrome",
    "Un palindrome se lit de la même façon dans les deux sens, selon les règles de normalisation indiquées.\n\nstr.lower() convertit en minuscules ; str.replace(a,b) remplace les occurrences de a par b. Les chaînes sont immuables : ces méthodes retournent une nouvelle chaîne. Un slice s[début:fin:pas] permet de parcourir une chaîne avec un pas positif ou négatif. Ici seuls les espaces et la casse doivent être ignorés."
  ],
  [
    "Base64 : encodage de données",
    "Objectif : comprendre comment représenter des données binaires sous forme de texte ASCII, par exemple pour les transmettre dans du JSON.\n\nBase64 transforme chaque groupe de 3 octets en 4 caractères. Le caractère = sert éventuellement au remplissage. Ce n’est ni du chiffrement ni du hachage : on peut retrouver les données originales.\n\nEn Python, str représente du texte et bytes représente des octets. 'chat'.encode('utf-8') donne b'chat'. À l’inverse, b'chat'.decode('utf-8') donne 'chat'.\n\nBibliothèque standard : import base64. La fonction base64.b64encode attend des bytes et retourne des bytes. base64.b64decode effectue l’opération inverse.\n\nExemple indépendant : base64.b64encode(b'ABC') donne b'QUJD'. Attention : b'QUJD' et 'QUJD' ne sont pas du même type.\n\nPour cet exercice, tu reçois une chaîne Unicode et dois retourner une chaîne ASCII encodée en Base64, sans préfixe b ni guillemets supplémentaires."
  ],
  [
    "SHA-256 : empreinte cryptographique",
    "Objectif : calculer une empreinte permettant notamment de vérifier l’intégrité d’une donnée.\n\nSHA-256 transforme une suite d’octets de longueur quelconque en une empreinte de 256 bits (32 octets). En hexadécimal, chaque octet est représenté par deux caractères, soit 64 caractères au total. Le même contenu donne toujours la même empreinte. Une petite modification du contenu change généralement fortement l’empreinte.\n\nContrairement à Base64, SHA-256 n’est pas conçu pour retrouver le contenu original. Il ne chiffre pas les données et ne suffit pas à stocker des mots de passe de manière sûre.\n\nBibliothèque standard : import hashlib. hashlib.sha256 reçoit des bytes et retourne un objet de hachage. Sa méthode digest() retourne les 32 octets bruts ; hexdigest() retourne leur représentation hexadécimale sous forme de str.\n\nExemple indépendant : hashlib.sha256(b'').hexdigest() donne e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855.\n\nPour cet exercice, le texte reçu doit être interprété en UTF-8. Le résultat attendu est une chaîne hexadécimale en minuscules, et non un objet de hachage ou des bytes."
  ],
  [
    "Chiffrement de César",
    "Un décalage alphabétique revient au début de l’alphabet après z. Le modulo donne le reste d’une division : 17 % 5 vaut 2.\n\nASCII attribue un code numérique à chaque caractère. ord('a') vaut 97 et chr(97) vaut 'a'. Les minuscules ASCII occupent 26 codes consécutifs. Le modulo avec un diviseur positif ramène un entier dans un intervalle cyclique, même pour un décalage négatif. Les autres caractères doivent rester inchangés."
  ],
  [
    "Tuples",
    "Un tuple est une séquence immuable. Exemple : ('article', 3). Chaque position représente une information distincte.\n\nLe déballage de tuple permet d’attribuer plusieurs valeurs : nom, quantité = ('stylo', 4). Un total est une somme de sous-totaux. Une liste vide doit produire un total nul. Les prix et quantités sont numériques."
  ],
  [
    "Factorielle",
    "n! est le produit des entiers de 1 à n. Par convention, 0! = 1.\n\nL’opérateur * multiplie deux nombres. Une boucle peut mettre à jour un accumulateur à chaque passage. Exemple mathématique : 3! = 3 × 2 × 1 = 6. Le domaine de cet exercice est limité aux entiers non négatifs."
  ],
  [
    "Suite de Fibonacci",
    "Chaque terme à partir du troisième est la somme des deux précédents. F(0)=0 et F(1)=1.\n\nExemple de suite : 0, 1, 1, 2, 3, 5, 8. L’indice commence à zéro. Python permet une affectation simultanée : a, b = b, a échange deux valeurs sans variable temporaire. Une approche itérative évite de recalculer les mêmes termes."
  ],
  [
    "Complexité logarithmique",
    "O(log n) signifie que le nombre d’opérations croît logarithmiquement avec la taille des données. Doubler la taille ajoute approximativement une étape dans une recherche par divisions successives.\n\nUne liste triée permet de comparer une valeur à un élément intermédiaire et d’écarter une partie des candidats. len(xs) donne la longueur ; // effectue une division entière. Les indices commencent à 0. Le résultat -1 représente une absence, pas un accès au dernier élément."
  ],
  [
    "Paires de délimiteurs",
    "Une paire doit être fermée dans le bon ordre. Une pile est une structure LIFO : le dernier élément ajouté est le premier retiré.\n\nExemple valide : {[]}. Exemple invalide : ([)]. Une liste Python propose append pour ajouter un élément et pop pour retirer le dernier. Appeler pop sur une liste vide provoque IndexError. Une chaîne vide de délimiteurs est équilibrée."
  ],
  [
    "Intervalles",
    "Un intervalle représente une portion comprise entre deux bornes. Deux intervalles se chevauchent lorsqu’ils partagent une partie commune.\n\nExemple : (2, 4) et (3, 7) partagent une zone ; (2, 4) et (8, 9) sont disjoints. Dans cet exercice, deux intervalles qui se touchent sont aussi fusionnés. sorted retourne une nouvelle liste triée ; les tuples sont comparés lexicographiquement. max retourne la plus grande valeur."
  ],
  [
    "Générateur",
    "Une fonction contenant yield produit des valeurs progressivement et suspend son exécution entre deux valeurs. Exemple : def demo(): yield 42.\n\nExemple indépendant : une fonction contenant yield 'a' puis yield 'b' produit successivement ces deux valeurs. list(générateur) consomme ses valeurs. Un slice xs[2:4] contient les éléments d’indices 2 et 3. La taille demandée est strictement positive ; le dernier lot peut être incomplet."
  ],
  [
    "Décorateur et mémoïsation",
    "Un décorateur reçoit une fonction et retourne une fonction modifiée. La mémoïsation conserve des résultats déjà calculés. Une fermeture peut retenir des variables de son contexte.\n\nLes fonctions sont des objets Python : on peut les passer en argument ou les retourner. *args regroupe les arguments positionnels dans un tuple. Une fonction interne peut accéder aux variables de la fonction externe. Les arguments utilisés comme clés doivent être hachables. Le cache doit être propre à chaque fonction décorée."
  ],
  [
    "JSON",
    "JSON est un format textuel d’échange de données. Un objet JSON correspond généralement à un dict Python, un tableau à une list. json.loads convertit du texte JSON en objets Python.\n\nExemple : json.loads('{\"active\":true}') donne {'active': True}. Les clés JSON sont des chaînes entre guillemets doubles. Les valeurs null, true et false deviennent None, True et False. Dans cet exercice, le JSON est déjà fourni sous forme de texte valide, pas de chemin de fichier."
  ],
  [
    "CSV",
    "Un CSV contient des lignes et des colonnes, souvent séparées par des virgules. La première ligne peut contenir les noms des colonnes. Les valeurs lues sont généralement des chaînes.\n\nExemple de CSV : 'name,score\\nAda,10\\n'. io.StringIO transforme une chaîne en flux texte lisible comme un fichier. csv.DictReader produit un dictionnaire par ligne avec les en-têtes comme clés. int('10') donne 10. Les montants de cet exercice sont des entiers."
  ],
  [
    "Exceptions",
    "Une exception signale une erreur pendant l’exécution. ValueError indique une valeur inadaptée ; TypeError un type incompatible. try/except permet de traiter ces erreurs.\n\nExemples : int('42') fonctionne ; int('abc') lève ValueError ; int(None) lève TypeError. Une clause except (ValueError, TypeError) peut traiter ces deux catégories. Évite de masquer toutes les exceptions avec un except sans type. None représente ici une conversion impossible."
  ],
  [
    "HMAC",
    "HMAC calcule un code d’authentification à partir d’un message et d’une clé secrète. Il sert à vérifier l’intégrité et l’authenticité, pas à masquer le message.\n\nLa bibliothèque standard hmac fournit hmac.new(key, msg, digestmod). La clé et le message doivent être des octets ; hashlib.sha256 peut être utilisé comme fonction de hachage. L’objet retourné expose digest() et hexdigest(). Une signature HMAC n’est pas une signature asymétrique : les deux parties partagent une clé secrète."
  ],
  [
    "Octets et XOR",
    "Un octet contient 8 bits et représente une valeur de 0 à 255. XOR (^) donne 1 lorsque deux bits diffèrent. Exemple : 6 ^ 3 vaut 5. Un XOR à clé répétée n’est pas un chiffrement moderne sûr.\n\nParcourir b'ABC' donne les entiers 65, 66, 67. bytes([65, 66]) construit b'AB'. XOR est réversible : (x ^ k) ^ k == x. La clé doit être comprise entre 0 et 255. Le résultat doit être de type bytes, pas une liste d’entiers."
  ],
  [
    "Agrégation",
    "Agréger signifie regrouper plusieurs observations pour obtenir un résultat synthétique par groupe. Le chiffre d’affaires d’une ligne correspond au prix multiplié par la quantité.\n\nExemple de données : [('stylo', 2, 3), ('cahier', 5, 1)]. Chaque ligne contient le produit, son prix unitaire et la quantité. Plusieurs lignes peuvent concerner le même produit. Un dictionnaire permet de représenter un total par identifiant. Le résultat doit contenir les produits rencontrés."
  ],
  [
    "Graphe non pondéré",
    "Un graphe contient des sommets et des liens. Dans un graphe non pondéré, chaque lien compte pour une unité de distance. Un dictionnaire d’adjacence associe chaque sommet à ses voisins.\n\nUn graphe peut être orienté : si A possède B comme voisin, cela ne garantit pas le lien inverse. Exemple : {'a':['b'], 'b':[]} représente un lien de a vers b. Un cycle peut ramener à un sommet déjà visité. collections.deque permet d’ajouter à droite et de retirer à gauche efficacement. La distance d’un sommet à lui-même est 0 ; un sommet inaccessible donne -1."
  ]
];
