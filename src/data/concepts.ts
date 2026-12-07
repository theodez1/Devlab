export const concepts: readonly (readonly [string,string])[] = [
  [
    "Entiers et bornes",
    "Un entier (int) représente un nombre sans partie décimale. Une borne inclusive fait partie de l’intervalle."
  ],
  [
    "Doublons et ordre",
    "Un doublon est une valeur déjà rencontrée. Conserver l’ordre signifie garder la première apparition de chaque valeur."
  ],
  [
    "Dictionnaire",
    "Un dict associe une clé unique à une valeur. Exemple : {'Paris': 75}. Une fréquence est un nombre d’occurrences."
  ],
  [
    "Palindrome",
    "Un palindrome se lit de la même façon dans les deux sens, selon les règles de normalisation indiquées."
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
    "Un décalage alphabétique revient au début de l’alphabet après z. Le modulo donne le reste d’une division : 17 % 5 vaut 2."
  ],
  [
    "Tuples",
    "Un tuple est une séquence immuable. Exemple : ('article', 3). Chaque position représente une information distincte."
  ],
  [
    "Factorielle",
    "n! est le produit des entiers de 1 à n. Par convention, 0! = 1."
  ],
  [
    "Suite de Fibonacci",
    "Chaque terme à partir du troisième est la somme des deux précédents. F(0)=0 et F(1)=1."
  ],
  [
    "Complexité logarithmique",
    "O(log n) signifie que le nombre d’opérations croît logarithmiquement avec la taille des données. Doubler la taille ajoute approximativement une étape dans une recherche par divisions successives."
  ],
  [
    "Paires de délimiteurs",
    "Une paire doit être fermée dans le bon ordre. Une pile est une structure LIFO : le dernier élément ajouté est le premier retiré."
  ],
  [
    "Intervalles",
    "Un intervalle représente une portion comprise entre deux bornes. Deux intervalles se chevauchent lorsqu’ils partagent une partie commune."
  ],
  [
    "Générateur",
    "Une fonction contenant yield produit des valeurs progressivement et suspend son exécution entre deux valeurs. Exemple : def demo(): yield 42."
  ],
  [
    "Décorateur et mémoïsation",
    "Un décorateur reçoit une fonction et retourne une fonction modifiée. La mémoïsation conserve des résultats déjà calculés. Une fermeture peut retenir des variables de son contexte."
  ],
  [
    "JSON",
    "JSON est un format textuel d’échange de données. Un objet JSON correspond généralement à un dict Python, un tableau à une list. json.loads convertit du texte JSON en objets Python."
  ],
  [
    "CSV",
    "Un CSV contient des lignes et des colonnes, souvent séparées par des virgules. La première ligne peut contenir les noms des colonnes. Les valeurs lues sont généralement des chaînes."
  ],
  [
    "Exceptions",
    "Une exception signale une erreur pendant l’exécution. ValueError indique une valeur inadaptée ; TypeError un type incompatible. try/except permet de traiter ces erreurs."
  ],
  [
    "HMAC",
    "HMAC calcule un code d’authentification à partir d’un message et d’une clé secrète. Il sert à vérifier l’intégrité et l’authenticité, pas à masquer le message."
  ],
  [
    "Octets et XOR",
    "Un octet contient 8 bits et représente une valeur de 0 à 255. XOR (^) donne 1 lorsque deux bits diffèrent. Exemple : 6 ^ 3 vaut 5. Un XOR à clé répétée n’est pas un chiffrement moderne sûr."
  ],
  [
    "Agrégation",
    "Agréger signifie regrouper plusieurs observations pour obtenir un résultat synthétique par groupe. Le chiffre d’affaires d’une ligne correspond au prix multiplié par la quantité."
  ],
  [
    "Graphe non pondéré",
    "Un graphe contient des sommets et des liens. Dans un graphe non pondéré, chaque lien compte pour une unité de distance. Un dictionnaire d’adjacence associe chaque sommet à ses voisins."
  ]
];
