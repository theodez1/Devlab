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
    "Base64",
    "Base64 représente des octets sous forme de caractères imprimables. Ce n’est pas du chiffrement. UTF-8 transforme du texte en octets."
  ],
  [
    "Fonction de hachage",
    "SHA-256 produit une empreinte de 256 bits, représentée par 64 caractères hexadécimaux. Le hachage n’est pas réversible comme un chiffrement."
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
