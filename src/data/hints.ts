export const hints: readonly (readonly string[])[] = [
  [
    "Identifie les entiers à additionner.",
    "Attention à la borne finale exclue de range.",
    "Additionne les valeurs de 1 à n inclus ; pour n=0, la somme est vide."
  ],
  [
    "Garde uniquement la première apparition.",
    "Mémorise les valeurs déjà rencontrées.",
    "Parcours xs et ajoute une valeur au résultat seulement si elle est nouvelle."
  ],
  [
    "Sépare les mots du texte.",
    "Associe chaque mot à un compteur.",
    "Pour chaque mot, récupère son compteur initialisé à zéro puis incrémente-le."
  ],
  [
    "Compare le texte dans les deux sens.",
    "Supprime les espaces et uniformise la casse.",
    "Compare la chaîne normalisée à sa version inversée."
  ],
  [
    "Base64 travaille sur des octets.",
    "Convertis le texte UTF-8 avant d’appeler b64encode.",
    "Convertis les octets encodés en str avant de retourner le résultat."
  ],
  [
    "L’empreinte porte sur les octets UTF-8.",
    "Crée un objet SHA-256 avec hashlib.",
    "Récupère sa représentation hexadécimale avec hexdigest."
  ],
  [
    "Ne transforme que les minuscules ASCII.",
    "Convertis une lettre en position entre 0 et 25.",
    "Ajoute k, applique modulo 26 puis reconvertis en caractère."
  ],
  [
    "Chaque ligne représente un prix et une quantité.",
    "Calcule le sous-total de chaque couple.",
    "Additionne tous les sous-totaux, même si la liste est vide."
  ],
  [
    "Le produit vide vaut 1.",
    "Initialise un accumulateur multiplicatif.",
    "Multiplie successivement par les entiers de 1 à n."
  ],
  [
    "Pars des deux premiers termes.",
    "Conserve seulement deux termes consécutifs.",
    "Répète n fois la mise à jour simultanée des deux termes."
  ],
  [
    "Exploite le tri de la liste.",
    "Maintiens deux bornes et examine le milieu.",
    "Réduis la moitié impossible jusqu’à trouver x ou épuiser les bornes."
  ],
  [
    "La dernière ouverture doit être fermée en premier.",
    "Mémorise les ouvertures dans une pile.",
    "À chaque fermeture vérifie le sommet ; la pile doit être vide à la fin."
  ],
  [
    "Commence par ordonner les intervalles.",
    "Compare le début courant à la fin du dernier intervalle retenu.",
    "Étends la fin si les intervalles se touchent ou se chevauchent ; sinon ajoute un intervalle."
  ],
  [
    "Le dernier lot peut être incomplet.",
    "Avance par pas de n.",
    "Produis chaque tranche avec yield plutôt que de retourner toutes les tranches."
  ],
  [
    "Le décorateur doit retourner une fonction.",
    "Conserve un cache propre à la fonction décorée.",
    "Utilise le tuple des arguments comme clé et appelle fn uniquement si la clé manque."
  ],
  [
    "Le texte JSON représente une liste d’objets.",
    "Désérialise avec json.loads.",
    "Parcours les objets et récupère la valeur de name."
  ],
  [
    "La première ligne contient les en-têtes.",
    "Transforme raw en flux texte et utilise DictReader.",
    "Convertis chaque amount en entier avant de les additionner."
  ],
  [
    "Une conversion peut échouer pour plusieurs raisons.",
    "Entoure int(x) d’un try.",
    "Intercepte ValueError et TypeError et retourne None."
  ],
  [
    "La clé et le message doivent être des octets.",
    "Utilise HMAC avec SHA-256 comme fonction de hachage.",
    "Retourne la représentation hexadécimale du résultat."
  ],
  [
    "Chaque octet est un entier.",
    "Applique ^ entre chaque octet et la clé.",
    "Reconstruis un objet bytes à partir des valeurs obtenues."
  ],
  [
    "Plusieurs lignes peuvent concerner le même produit.",
    "Associe un total à chaque produit.",
    "Ajoute prix × quantité au total précédent."
  ],
  [
    "Chaque lien coûte une unité.",
    "Explore les sommets par distance croissante.",
    "Utilise une file de couples sommet-distance et marque les sommets dès leur découverte."
  ],
  [
    "Le résultat est un total monétaire.",
    "Additionne les prix avant l’arrondi.",
    "Applique round avec deux décimales au total."
  ],
  [
    "Un article absent a un stock nul.",
    "Récupère la quantité disponible.",
    "Compare cette quantité à qty."
  ],
  [
    "Un identifiant composé d’espaces est vide.",
    "Nettoie les espaces avant de vérifier le contenu.",
    "Conserve les identifiants non vides et convertis-les en minuscules."
  ],
  [
    "Deux créneaux contigus ne se chevauchent pas.",
    "Cherche le début le plus tardif et la fin la plus précoce.",
    "Le chevauchement existe si ce début est strictement inférieur à cette fin."
  ],
  [
    "La moyenne nécessite au moins une note.",
    "Traite la liste vide avant le calcul.",
    "Divise la somme par le nombre de notes."
  ],
  [
    "Les bornes 2 et 10 sont inclusives.",
    "Examine les seuils dans l’ordre croissant.",
    "Retourne 5, 10 ou 20 selon le premier seuil satisfait."
  ],
  [
    "La casse ne doit pas influencer la comparaison.",
    "Normalise les deux adresses.",
    "Parcours les utilisateurs dans l’ordre et retourne le premier correspondant ou None."
  ],
  [
    "ERROR seul ne suffit pas.",
    "Vérifie le préfixe exact ERROR suivi d’un espace.",
    "Compte uniquement les lignes satisfaisant ce test."
  ],
  [
    "Les références répétées ne doivent apparaître qu’une fois.",
    "Compare les références attendues aux références présentes.",
    "Retire les présentes puis trie les références restantes."
  ],
  [
    "Deux critères de tri sont nécessaires.",
    "Le score décroît mais le nom croît.",
    "Utilise une clé composée du score négatif et du nom."
  ],
  [
    "Les sorties sont déjà négatives.",
    "Le solde initial est zéro.",
    "Additionne les montants sans modifier leur signe."
  ],
  [
    "La page 1 commence à l’indice zéro.",
    "Calcule le décalage à partir de n-1.",
    "Prends une tranche de size éléments à partir de ce décalage."
  ],
  [
    "Vérifie le taux avant le calcul.",
    "Les valeurs 0 et 100 sont autorisées.",
    "Lève ValueError hors limites ; sinon multiplie le prix par la fraction restante."
  ],
  [
    "Le nombre d’éléments est toujours défini.",
    "Le minimum et le maximum nécessitent une liste non vide.",
    "Construis les trois clés en traitant explicitement le cas vide."
  ],
  [
    "Ne tronque pas un texte de longueur exactement n.",
    "Compare len(s) à n.",
    "Si nécessaire, conserve les n premiers caractères puis ajoute le caractère …."
  ],
  [
    "Chaque client possède sa propre liste.",
    "Crée une liste lors de la première apparition du client.",
    "Ajoute chaque montant à la liste correspondante dans l’ordre."
  ],
  [
    "Une réservation est possible seulement si aucun conflit n’existe.",
    "Compare le créneau demandé à chaque créneau existant.",
    "Un conflit existe si le début maximal précède strictement la fin minimale."
  ],
  [
    "Sépare les clés communes des clés propres à chaque dictionnaire.",
    "Compare les valeurs uniquement pour les clés communes.",
    "Construis et trie les trois listes added, removed et changed."
  ],
  [
    "Le dernier lot peut être plus petit.",
    "Les débuts des lots sont espacés de size.",
    "Prends une tranche à chaque début et rassemble les tranches."
  ],
  [
    "La dernière apparition doit remplacer les précédentes.",
    "Associe une valeur à chaque identifiant.",
    "Parcours les couples dans l’ordre et écrase la valeur de la clé à chaque fois."
  ],
  [
    "Une extension est le suffixe du nom de fichier.",
    "PurePath.suffix fournit le suffixe final.",
    "Retire le point initial et convertis en minuscules."
  ],
  [
    "Ne modifie pas les dictionnaires d’origine.",
    "Commence par les valeurs par défaut.",
    "Applique les valeurs personnalisées ensuite pour écraser les clés communes."
  ],
  [
    "Chaque fenêtre contient exactement k mesures.",
    "Les débuts valides vont de zéro à len(xs)-k.",
    "Calcule la moyenne de chaque tranche complète."
  ],
  [
    "Une valeur répétée apparaît au moins deux fois.",
    "Compte les occurrences de chaque valeur.",
    "Garde les valeurs dont le compteur dépasse un, puis trie-les."
  ],
  [
    "Une valeur peut être un entier ou une liste.",
    "Traite les sous-listes avec la même logique que la liste principale.",
    "Ajoute les entiers directement et concatène les résultats des sous-listes."
  ],
  [
    "En cas d’égalité, garde le premier travail.",
    "Compare uniquement les priorités.",
    "Traite le cas vide puis sélectionne le travail de priorité maximale."
  ],
  [
    "Le coût dépend de chaque paire de sommets consécutifs.",
    "Les liens sont orientés.",
    "Additionne les coûts des paires ; retourne None dès qu’une paire manque."
  ],
  [
    "La recherche porte sur une sous-chaîne.",
    "Normalise la requête et chaque nom.",
    "Conserve les noms correspondants dans leur ordre d’origine."
  ],
  [
    "Le résultat est du texte JSON, pas un dictionnaire.",
    "json.dumps permet de régler le tri des clés.",
    "Utilise des séparateurs sans espaces et active le tri."
  ],
  [
    "Compare des empreintes hexadécimales.",
    "Calcule SHA-256 directement sur data.",
    "Compare hexdigest à expected, éventuellement avec compare_digest."
  ],
  [
    "Convertis chaque heure en minutes depuis minuit.",
    "Soustrais le début de la fin.",
    "Ramène la différence dans une journée de 1440 minutes."
  ],
  [
    "Un seul rôle autorisant l’action suffit.",
    "Un rôle absent ne possède aucun droit.",
    "Teste l’appartenance de action aux droits de chaque rôle."
  ],
  [
    "Les segments sont des entiers, pas du texte.",
    "Complète les segments manquants par zéro.",
    "Compare les segments dans l’ordre et décide au premier écart."
  ],
  [
    "Le transfert ne doit pas modifier accounts.",
    "Vérifie le montant et le solde source.",
    "Copie les soldes, débite src et crédite dst."
  ],
  [
    "Une valeur entière est une taille ; un dictionnaire est un dossier.",
    "Calcule les tailles des sous-dossiers de la même façon.",
    "Additionne les tailles directes et celles des sous-dossiers."
  ],
  [
    "Une dépendance doit précéder son projet.",
    "Distingue les projets en cours de visite des projets terminés.",
    "Visite les dépendances avant d’ajouter le projet ; une revisite active indique un cycle."
  ],
  [
    "Seules les répétitions consécutives sont regroupées.",
    "Conserve le caractère courant et son compteur.",
    "À chaque changement, enregistre le groupe précédent ; n’oublie pas le dernier."
  ],
  [
    "Un accès rend une clé la plus récente.",
    "Maintiens les clés dans l’ordre de récence.",
    "Déplace la clé accédée en fin et retire la première si la capacité est dépassée."
  ],
  [
    "Les valeurs égales au seuil sont exclues.",
    "Repère les indices consécutifs qui dépassent le seuil.",
    "Étends le dernier intervalle si l’indice suit sa fin, sinon ouvre un intervalle."
  ],
  [
    "Le sommet de départ fait partie du résultat.",
    "Mémorise les sommets visités pour éviter les cycles.",
    "Explore les voisins non visités puis trie les sommets atteints."
  ],
  [
    "Une référence manquante vaut zéro.",
    "Considère les clés des deux inventaires.",
    "Calcule a moins b pour chaque clé et ignore les écarts nuls."
  ],
  [
    "Une ligne peut échouer sur le nom ou l’âge.",
    "Vérifie le type avant les opérations sur les valeurs.",
    "Collecte les indices des noms vides ou des âges non int exacts ou hors limites."
  ],
  [
    "Vérifie d’abord que k est valide.",
    "Calcule la somme de la première fenêtre.",
    "À chaque déplacement, retire la valeur sortante et ajoute l’entrante ; conserve le maximum."
  ],
  [
    "Le tri possède trois critères.",
    "La priorité décroît à date identique.",
    "Trie par date, priorité négative puis nom, et extrait les noms."
  ],
  [
    "Le trajet le moins cher n’est pas forcément celui avec le moins de liens.",
    "Explore les candidats par coût cumulé croissant.",
    "Utilise une file de priorité et finalise chaque sommet à son premier retrait."
  ],
  [
    "Choisir la plus grosse pièce n’est pas toujours optimal.",
    "Calcule le minimum pour les montants plus petits.",
    "Pour chaque montant, examine les pièces utilisables et ajoute une pièce au meilleur sous-résultat."
  ]
];
