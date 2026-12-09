import type {Exercise} from '../exercises';
export const extraExercises: Exercise[] = [
  [
    "Factorielle",
    "Fonctions",
    "Calcule n! pour n positif ou nul.",
    "def fact(n):\n    pass",
    "assert fact(0)==1\nassert fact(5)==120",
    "Utilise une boucle.",
    "def fact(n):\n    r=1\n    for i in range(1,n+1):\n        r*=i\n    return r",
    "Débutant"
  ],
  [
    "Fibonacci",
    "Algorithmes",
    "Retourne le n-ième terme, F(0)=0.",
    "def fib(n):\n    pass",
    "assert fib(0)==0\nassert fib(10)==55",
    "Deux variables suffisent.",
    "def fib(n):\n    a,b=0,1\n    for _ in range(n):\n        a,b=b,a+b\n    return a",
    "Intermédiaire"
  ],
  [
    "Recherche dichotomique",
    "Algorithmes",
    "Retourne l'indice de x dans une liste triée, sinon -1, en O(log n).",
    "def search(xs,x):\n    pass",
    "assert search([1,3,5,7],5)==2\nassert search([],1)==-1",
    "Réduis l'intervalle de moitié.",
    "def search(xs,x):\n    a,b=0,len(xs)-1\n    while a<=b:\n        m=(a+b)//2\n        if xs[m]==x:\n            return m\n        if xs[m]<x:\n            a=m+1\n        else:\n            b=m-1\n    return -1",
    "Intermédiaire"
  ],
  [
    "Parenthèses équilibrées",
    "Algorithmes",
    "Vérifie les paires (), [] et {}.",
    "def balanced(s):\n    pass",
    "assert balanced('([])')\nassert not balanced('([)]')",
    "Utilise une pile.",
    "def balanced(s):\n    stack=[]\n    pairs={')':'(',']':'[','}':'{'}\n    for c in s:\n        if c in pairs.values():\n            stack.append(c)\n        elif c in pairs and (not stack or stack.pop()!=pairs[c]):\n            return False\n    return not stack",
    "Intermédiaire"
  ],
  [
    "Fusion d'intervalles",
    "Algorithmes",
    "Fusionne les intervalles qui se chevauchent.",
    "def merge(xs):\n    pass",
    "assert merge([(1,3),(2,5),(8,9)])==[(1,5),(8,9)]",
    "Trie les intervalles.",
    "def merge(xs):\n    out=[]\n    for a,b in sorted(xs):\n        if out and a<=out[-1][1]:\n            out[-1]=(out[-1][0],max(b,out[-1][1]))\n        else:\n            out.append((a,b))\n    return out",
    "Avancé"
  ],
  [
    "Générateur de lots",
    "Python avancé",
    "Produis des lots de taille n avec yield.",
    "def chunks(xs,n):\n    pass",
    "assert list(chunks([1,2,3],2))==[[1,2],[3]]",
    "Utilise range avec un pas.",
    "def chunks(xs,n):\n    for i in range(0,len(xs),n):\n        yield xs[i:i+n]",
    "Intermédiaire"
  ],
  [
    "Décorateur de mémoïsation",
    "Python avancé",
    "Crée un décorateur qui mémorise les résultats des appels positionnels.",
    "def memo(fn):\n    pass",
    "calls=[]\ndef f(x): return calls.append(x) or x*2\ng=memo(f)\nassert g(2)==g(2)==4\nassert calls==[2]",
    "Une fermeture peut conserver un dictionnaire.",
    "def memo(fn):\n    cache={}\n    def wrapper(*args):\n        if args not in cache:\n            cache[args]=fn(*args)\n        return cache[args]\n    return wrapper",
    "Avancé"
  ],
  [
    "JSON",
    "Fichiers et données",
    "Lis une chaîne JSON et retourne les noms des utilisateurs.",
    "def names(raw):\n    pass",
    "assert names('[{\"name\":\"Ada\"}]')==['Ada']",
    "Utilise json.loads.",
    "import json\ndef names(raw):\n    return [x['name'] for x in json.loads(raw)]",
    "Débutant"
  ],
  [
    "CSV",
    "Fichiers et données",
    "Additionne la colonne amount d'un CSV.",
    "def revenue(raw):\n    pass",
    "assert revenue('amount\\n12\\n8\\n')==20",
    "Utilise csv.DictReader et io.StringIO.",
    "import csv\nimport io\ndef revenue(raw):\n    return sum(int(x['amount']) for x in csv.DictReader(io.StringIO(raw)))",
    "Intermédiaire"
  ],
  [
    "Conversion robuste",
    "Exceptions",
    "Convertis une valeur en entier ou retourne None.",
    "def safe_int(x):\n    pass",
    "assert safe_int('12')==12\nassert safe_int('abc') is None\nassert safe_int(None) is None",
    "Intercepte ValueError et TypeError.",
    "def safe_int(x):\n    try:\n        return int(x)\n    except (ValueError,TypeError):\n        return None",
    "Débutant"
  ],
  [
    "HMAC",
    "Cryptographie",
    "Calcule une signature HMAC-SHA256 hexadécimale.",
    "def sign(key,msg):\n    pass",
    "assert len(sign('key','message'))==64\nassert sign('a','b')!=sign('c','b')",
    "Utilise hmac.new et hashlib.sha256.",
    "import hmac\nimport hashlib\ndef sign(key,msg):\n    return hmac.new(key.encode(),msg.encode(),hashlib.sha256).hexdigest()",
    "Intermédiaire"
  ],
  [
    "XOR",
    "Cryptographie",
    "Applique un XOR à chaque octet avec une clé entière (exercice historique).",
    "def xor(data,key):\n    pass",
    "assert xor(b'abc',1)==b'`cb'\nassert xor(xor(b'abc',42),42)==b'abc'",
    "Utilise l'opérateur ^.",
    "def xor(data,key):\n    return bytes(x^key for x in data)",
    "Intermédiaire"
  ],
  [
    "Agrégation de ventes",
    "Cas pratiques",
    "Retourne le chiffre d'affaires par produit à partir de tuples produit, prix, quantité.",
    "def sales(rows):\n    pass",
    "assert sales([('a',2,3),('a',4,1)])=={'a':10}",
    "Accumule dans un dictionnaire.",
    "def sales(rows):\n    d={}\n    for p,v,q in rows:\n        d[p]=d.get(p,0)+v*q\n    return d",
    "Intermédiaire"
  ],
  [
    "Plus court chemin",
    "Algorithmes",
    "Retourne la distance minimale dans un graphe non pondéré, ou -1.",
    "def distance(graph,start,end):\n    pass",
    "assert distance({'a':['b'],'b':['c']},'a','c')==2\nassert distance({},'a','z')==-1",
    "Parcours en largeur avec deque.",
    "from collections import deque\ndef distance(graph,start,end):\n    q=deque([(start,0)])\n    seen={start}\n    while q:\n        n,d=q.popleft()\n        if n==end:\n            return d\n        for v in graph.get(n,[]):\n            if v not in seen:\n                seen.add(v)\n                q.append((v,d+1))\n    return -1",
    "Avancé"
  ]
];
