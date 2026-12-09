import type {Exercise} from '../exercises';
export const finalChallenges: Exercise[] = [
  [
    "Facture",
    "Défis libres",
    "Retourne la somme des prix, arrondie à deux décimales.",
    "def total(prices):\n    pass",
    "assert total([1.23,2.34])==3.57\nassert total([])==0",
    "Relis les contraintes et essaie un exemple à la main.",
    "def total(prices):\n    return round(sum(prices),2)",
    "Débutant"
  ],
  [
    "Stock",
    "Défis libres",
    "Indique si la quantité demandée est disponible.",
    "def available(stock,item,qty):\n    pass",
    "assert available({'a':3},'a',2)\nassert not available({},'a',1)",
    "Relis les contraintes et essaie un exemple à la main.",
    "def available(stock,item,qty):\n    return stock.get(item,0)>=qty",
    "Débutant"
  ],
  [
    "Identifiants",
    "Défis libres",
    "Retourne les identifiants non vides, sans espaces externes, en minuscules.",
    "def clean(ids):\n    pass",
    "assert clean([' A ','',' B'])==['a','b']",
    "Relis les contraintes et essaie un exemple à la main.",
    "def clean(ids):\n    return [x.strip().lower() for x in ids if x.strip()]",
    "Débutant"
  ],
  [
    "Planning",
    "Défis libres",
    "Indique si deux créneaux semi-ouverts se chevauchent.\n\nPrécision : Un créneau semi-ouvert [début, fin) inclut son début mais exclut sa fin. Deux créneaux qui se touchent uniquement à leur extrémité ne se chevauchent pas.",
    "def overlap(a,b):\n    pass",
    "assert overlap((1,4),(3,5))\nassert not overlap((1,3),(3,5))",
    "Relis les contraintes et essaie un exemple à la main.",
    "def overlap(a,b):\n    return max(a[0],b[0])<min(a[1],b[1])",
    "Débutant"
  ],
  [
    "Notes",
    "Défis libres",
    "Retourne la moyenne ou None si aucune note.",
    "def average(xs):\n    pass",
    "assert average([2,4])==3\nassert average([]) is None",
    "Relis les contraintes et essaie un exemple à la main.",
    "def average(xs):\n    return sum(xs)/len(xs) if xs else None",
    "Débutant"
  ],
  [
    "Livraison",
    "Défis libres",
    "Tarif : 5 jusqu'à 2 kg inclus, 10 jusqu'à 10 kg inclus, sinon 20.",
    "def fee(weight):\n    pass",
    "assert fee(2)==5\nassert fee(10)==10\nassert fee(11)==20",
    "Relis les contraintes et essaie un exemple à la main.",
    "def fee(weight):\n    return 5 if weight<=2 else 10 if weight<=10 else 20",
    "Débutant"
  ],
  [
    "Contacts",
    "Défis libres",
    "Retourne le premier utilisateur dont l'adresse correspond sans tenir compte de la casse, sinon None.",
    "def find(users,email):\n    pass",
    "assert find([{'email':'A@b.fr'}],'a@b.fr')=={'email':'A@b.fr'}\nassert find([],'x') is None",
    "Relis les contraintes et essaie un exemple à la main.",
    "def find(users,email):\n    return next((u for u in users if u['email'].lower()==email.lower()),None)",
    "Débutant"
  ],
  [
    "Journal",
    "Défis libres",
    "Compte les lignes commençant par ERROR suivi d'un espace.",
    "def errors(lines):\n    pass",
    "assert errors(['ERROR x','INFO y','ERROR z'])==2",
    "Relis les contraintes et essaie un exemple à la main.",
    "def errors(lines):\n    return sum(x.startswith('ERROR ') for x in lines)",
    "Débutant"
  ],
  [
    "Inventaire",
    "Défis libres",
    "Retourne les références attendues absentes, triées et sans doublons.",
    "def missing(expected,actual):\n    pass",
    "assert missing(['b','a','a'],['b'])==['a']",
    "Relis les contraintes et essaie un exemple à la main.",
    "def missing(expected,actual):\n    return sorted(set(expected)-set(actual))",
    "Débutant"
  ],
  [
    "Classement",
    "Défis libres",
    "Trie les couples nom-score par score décroissant puis nom croissant.",
    "def rank(scores):\n    pass",
    "assert rank([('b',2),('a',2),('c',3)])==[('c',3),('a',2),('b',2)]",
    "Relis les contraintes et essaie un exemple à la main.",
    "def rank(scores):\n    return sorted(scores,key=lambda x:(-x[1],x[0]))",
    "Débutant"
  ],
  [
    "Budget",
    "Défis libres",
    "Retourne le solde après application des montants signés.\n\nPrécision : Un montant positif représente une entrée d’argent, un montant négatif une sortie. Le solde initial est zéro.",
    "def balance(rows):\n    pass",
    "assert balance([100,-20,-30])==50",
    "Relis les contraintes et essaie un exemple à la main.",
    "def balance(rows):\n    return sum(rows)",
    "Débutant"
  ],
  [
    "Pagination",
    "Défis libres",
    "Retourne la page n (numérotation à partir de 1).\n\nPrécision : La pagination découpe une collection en pages de taille size. La première page porte le numéro 1 ; une page au-delà des données est vide.",
    "def page(items,n,size):\n    pass",
    "assert page([1,2,3,4,5],2,2)==[3,4]\nassert page([],1,2)==[]",
    "Relis les contraintes et essaie un exemple à la main.",
    "def page(items,n,size):\n    return items[(n-1)*size:n*size]",
    "Débutant"
  ],
  [
    "Remises",
    "Défis libres",
    "Applique un pourcentage entre 0 et 100 ; sinon lève ValueError.",
    "def discount(price,rate):\n    pass",
    "assert discount(100,20)==80\nassert discount(50,0)==50",
    "Relis les contraintes et essaie un exemple à la main.",
    "def discount(price,rate):\n    if not 0<=rate<=100:\n        raise ValueError('rate')\n    return price*(1-rate/100)",
    "Débutant"
  ],
  [
    "Rapport",
    "Défis libres",
    "Retourne un dictionnaire count, min, max ; min et max valent None si vide.",
    "def summary(xs):\n    pass",
    "assert summary([2,1])=={'count':2,'min':1,'max':2}\nassert summary([])=={'count':0,'min':None,'max':None}",
    "Relis les contraintes et essaie un exemple à la main.",
    "def summary(xs):\n    return {'count':len(xs),'min':min(xs,default=None),'max':max(xs,default=None)}",
    "Débutant"
  ],
  [
    "Messages",
    "Défis libres",
    "Retourne le texte inchangé si sa longueur ne dépasse pas n, sinon les n premiers caractères suivis de ….",
    "def preview(s,n):\n    pass",
    "assert preview('abcdef',3)=='abc…'\nassert preview('abc',3)=='abc'",
    "Relis les contraintes et essaie un exemple à la main.",
    "def preview(s,n):\n    return s if len(s)<=n else s[:n]+'…'",
    "Débutant"
  ],
  [
    "Commandes",
    "Défis libres",
    "Regroupe les montants par client, dans leur ordre d'arrivée.",
    "def group(rows):\n    pass",
    "assert group([('a',1),('b',2),('a',3)])=={'a':[1,3],'b':[2]}",
    "Relis les contraintes et essaie un exemple à la main.",
    "def group(rows):\n    out={}\n    for k,v in rows:\n        out.setdefault(k,[]).append(v)\n    return out",
    "Intermédiaire"
  ],
  [
    "Réservations",
    "Défis libres",
    "Indique si le créneau demandé ne chevauche aucun créneau existant.\n\nPrécision : Les créneaux sont semi-ouverts : une réservation finissant à 10 h ne bloque pas une autre commençant à 10 h.",
    "def free(slots,requested):\n    pass",
    "assert free([(1,3)],(3,4))\nassert not free([(1,3)],(2,4))",
    "Relis les contraintes et essaie un exemple à la main.",
    "def free(slots,requested):\n    return all(max(a,requested[0])>=min(b,requested[1]) for a,b in slots)",
    "Intermédiaire"
  ],
  [
    "Synchronisation",
    "Défis libres",
    "Retourne les clés ajoutées, supprimées et modifiées sous forme de listes triées.\n\nPrécision : Une clé ajoutée existe uniquement dans new ; une clé supprimée uniquement dans old ; une clé modifiée existe dans les deux avec des valeurs différentes.",
    "def diff(old,new):\n    pass",
    "assert diff({'a':1,'b':2},{'a':3,'c':4})=={'added':['c'],'removed':['b'],'changed':['a']}",
    "Relis les contraintes et essaie un exemple à la main.",
    "def diff(old,new):\n    return {'added':sorted(new.keys()-old.keys()),'removed':sorted(old.keys()-new.keys()),'changed':sorted(k for k in old.keys()&new.keys() if old[k]!=new[k])}",
    "Intermédiaire"
  ],
  [
    "Capacité",
    "Défis libres",
    "Retourne les lots successifs, le dernier pouvant être incomplet.",
    "def batches(items,size):\n    pass",
    "assert batches([1,2,3],2)==[[1,2],[3]]",
    "Relis les contraintes et essaie un exemple à la main.",
    "def batches(items,size):\n    return [items[i:i+size] for i in range(0,len(items),size)]",
    "Intermédiaire"
  ],
  [
    "Historique",
    "Défis libres",
    "Retourne le dernier montant rencontré pour chaque identifiant.",
    "def latest(rows):\n    pass",
    "assert latest([('a',1),('a',2),('b',3)])=={'a':2,'b':3}",
    "Relis les contraintes et essaie un exemple à la main.",
    "def latest(rows):\n    return dict(rows)",
    "Intermédiaire"
  ],
  [
    "Chemins",
    "Défis libres",
    "Retourne l'extension minuscule sans point, ou une chaîne vide.",
    "def extension(path):\n    pass",
    "assert extension('a.TXT')=='txt'\nassert extension('README')==''",
    "Relis les contraintes et essaie un exemple à la main.",
    "def extension(path):\n    from pathlib import PurePath\n    return PurePath(path).suffix.lower().lstrip('.')",
    "Intermédiaire"
  ],
  [
    "Configuration",
    "Défis libres",
    "Retourne une nouvelle configuration, les valeurs personnalisées étant prioritaires.",
    "def config(defaults,overrides):\n    pass",
    "assert config({'a':1,'b':2},{'a':3})=={'a':3,'b':2}",
    "Relis les contraintes et essaie un exemple à la main.",
    "def config(defaults,overrides):\n    return {**defaults,**overrides}",
    "Intermédiaire"
  ],
  [
    "Mesures",
    "Défis libres",
    "Retourne les moyennes des fenêtres complètes de k mesures.\n\nPrécision : Une fenêtre complète contient exactement k mesures consécutives. Les fenêtres successives peuvent se chevaucher.",
    "def moving(xs,k):\n    pass",
    "assert moving([1,2,3,4],2)==[1.5,2.5,3.5]",
    "Relis les contraintes et essaie un exemple à la main.",
    "def moving(xs,k):\n    return [sum(xs[i:i+k])/k for i in range(len(xs)-k+1)]",
    "Intermédiaire"
  ],
  [
    "Audit",
    "Défis libres",
    "Retourne les valeurs répétées au moins deux fois, triées et uniques.",
    "def duplicates(xs):\n    pass",
    "assert duplicates([3,1,3,1,2])==[1,3]",
    "Relis les contraintes et essaie un exemple à la main.",
    "def duplicates(xs):\n    from collections import Counter\n    return sorted(k for k,v in Counter(xs).items() if v>1)",
    "Intermédiaire"
  ],
  [
    "Données imbriquées",
    "Défis libres",
    "Aplatis récursivement les listes imbriquées d'entiers.\n\nPrécision : Une liste imbriquée contient éventuellement d’autres listes à plusieurs profondeurs. Le résultat conserve l’ordre de lecture des entiers.",
    "def flatten(xs):\n    pass",
    "assert flatten([1,[2,[3]],[]])==[1,2,3]",
    "Relis les contraintes et essaie un exemple à la main.",
    "def flatten(xs):\n    out=[]\n    for x in xs:\n        out.extend(flatten(x) if isinstance(x,list) else [x])\n    return out",
    "Intermédiaire"
  ],
  [
    "Priorités",
    "Défis libres",
    "Retourne le nom du travail de priorité maximale, le premier en cas d'égalité, ou None.",
    "def next_job(jobs):\n    pass",
    "assert next_job([('a',2),('b',3),('c',3)])=='b'\nassert next_job([]) is None",
    "Relis les contraintes et essaie un exemple à la main.",
    "def next_job(jobs):\n    return max(jobs,key=lambda x:x[1])[0] if jobs else None",
    "Intermédiaire"
  ],
  [
    "Trajet",
    "Défis libres",
    "Additionne les coûts des arcs successifs ; retourne None si un arc manque.\n\nPrécision : Un arc est un lien orienté entre deux sommets. Le coût de (a,b) ne garantit pas l’existence de (b,a).",
    "def route_cost(route,edges):\n    pass",
    "assert route_cost(['a','b','c'],{('a','b'):2,('b','c'):3})==5\nassert route_cost(['a','z'],{}) is None",
    "Relis les contraintes et essaie un exemple à la main.",
    "def route_cost(route,edges):\n    try:\n        return sum(edges[a,b] for a,b in zip(route,route[1:]))\n    except KeyError:\n        return None",
    "Intermédiaire"
  ],
  [
    "Catalogue",
    "Défis libres",
    "Retourne les noms contenant q, sans distinction de casse, dans l'ordre initial.",
    "def search(items,q):\n    pass",
    "assert search(['Alpha','beta'],'AL')==['Alpha']",
    "Relis les contraintes et essaie un exemple à la main.",
    "def search(items,q):\n    return [x for x in items if q.lower() in x.lower()]",
    "Intermédiaire"
  ],
  [
    "Export",
    "Défis libres",
    "Retourne une chaîne JSON compacte représentant les données, avec clés triées.\n\nPrécision : Compact signifie sans espaces superflus entre les clés, valeurs et séparateurs.",
    "def export(rows):\n    pass",
    "assert export({'b':2,'a':1})=='{\"a\":1,\"b\":2}'",
    "Relis les contraintes et essaie un exemple à la main.",
    "def export(rows):\n    import json\n    return json.dumps(rows,sort_keys=True,separators=(',',':'))",
    "Intermédiaire"
  ],
  [
    "Intégrité",
    "Défis libres",
    "Indique si le SHA-256 hexadécimal des octets correspond à expected.\n\nPrécision : SHA-256 produit une empreinte de 32 octets, généralement représentée par 64 caractères hexadécimaux. expected contient cette représentation.",
    "def verify(data,expected):\n    pass",
    "assert verify(b'abc','ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad')\nassert not verify(b'a','x')",
    "Relis les contraintes et essaie un exemple à la main.",
    "def verify(data,expected):\n    import hashlib,hmac\n    return hmac.compare_digest(hashlib.sha256(data).hexdigest(),expected)",
    "Intermédiaire"
  ],
  [
    "Temps",
    "Défis libres",
    "Retourne la durée en minutes entre deux heures HH:MM, avec passage éventuel à minuit.\n\nPrécision : Si l’heure de fin est antérieure à celle de début, elle appartient au lendemain. Deux heures identiques donnent zéro minute.",
    "def duration(start,end):\n    pass",
    "assert duration('23:50','00:10')==20\nassert duration('12:00','13:30')==90",
    "Relis les contraintes et essaie un exemple à la main.",
    "def duration(start,end):\n    def minutes(s):\n        h,m=map(int,s.split(':'))\n        return h*60+m\n    return (minutes(end)-minutes(start))%1440",
    "Intermédiaire"
  ],
  [
    "Permissions",
    "Défis libres",
    "Indique si au moins un rôle autorise l'action.",
    "def allowed(roles,rights,action):\n    pass",
    "assert allowed(['reader'],{'reader':['read']},'read')\nassert not allowed([],{},'read')",
    "Relis les contraintes et essaie un exemple à la main.",
    "def allowed(roles,rights,action):\n    return any(action in rights.get(r,[]) for r in roles)",
    "Intermédiaire"
  ],
  [
    "Versions",
    "Défis libres",
    "Compare deux versions numériques séparées par des points, les zéros finaux étant insignifiants.\n\nPrécision : Les segments sont des nombres entiers : 1.10 est supérieur à 1.2 ; 1.0.0 et 1 représentent la même version. Retourne True uniquement si a est strictement supérieure à b.",
    "def newer(a,b):\n    pass",
    "assert newer('1.10','1.2')\nassert not newer('1.0','1')",
    "Relis les contraintes et essaie un exemple à la main.",
    "def newer(a,b):\n    from itertools import zip_longest\n    return next((x>y for x,y in zip_longest(map(int,a.split('.')),map(int,b.split('.')),fillvalue=0) if x!=y),False)",
    "Intermédiaire"
  ],
  [
    "Transactions",
    "Défis libres",
    "Retourne une copie des soldes après transfert ; lève ValueError si montant non positif ou solde insuffisant.",
    "def transfer(accounts,src,dst,amount):\n    pass",
    "assert transfer({'a':10,'b':0},'a','b',3)=={'a':7,'b':3}",
    "Relis les contraintes et essaie un exemple à la main.",
    "def transfer(accounts,src,dst,amount):\n    if amount<=0 or accounts[src]<amount:\n        raise ValueError('amount')\n    out=accounts.copy()\n    out[src]-=amount\n    out[dst]+=amount\n    return out",
    "Intermédiaire"
  ],
  [
    "Arborescence",
    "Défis libres",
    "Additionne les tailles entières dans un dictionnaire de dossiers imbriqués.\n\nPrécision : Chaque valeur entière représente la taille d’un fichier ; chaque dictionnaire représente un dossier contenant d’autres fichiers ou dossiers.",
    "def size(tree):\n    pass",
    "assert size({'a':3,'dir':{'b':4}})==7\nassert size({})==0",
    "Relis les contraintes et essaie un exemple à la main.",
    "def size(tree):\n    return sum(size(v) if isinstance(v,dict) else v for v in tree.values())",
    "Intermédiaire"
  ],
  [
    "Dépendances",
    "Défis libres",
    "Retourne un ordre où chaque dépendance précède son projet ; lève ValueError en cas de cycle.\n\nPrécision : Une dépendance doit être traitée avant le projet qui en a besoin. Un cycle existe lorsque des projets dépendent directement ou indirectement les uns des autres.",
    "def order(graph):\n    pass",
    "assert order({'app':['lib'],'lib':[]})==['lib','app']",
    "Relis les contraintes et essaie un exemple à la main.",
    "def order(graph):\n    done=set()\n    active=set()\n    out=[]\n    def visit(n):\n        if n in active:\n            raise ValueError('cycle')\n        if n in done:\n            return\n        active.add(n)\n        for d in graph.get(n,[]):\n            visit(d)\n        active.remove(n)\n        done.add(n)\n        out.append(n)\n    for n in graph:\n        visit(n)\n    return out",
    "Avancé"
  ],
  [
    "Compression",
    "Défis libres",
    "Retourne les couples caractère, nombre de répétitions consécutives.",
    "def pack(s):\n    pass",
    "assert pack('aaabbc')==[('a',3),('b',2),('c',1)]\nassert pack('')==[]",
    "Relis les contraintes et essaie un exemple à la main.",
    "def pack(s):\n    from itertools import groupby\n    return [(k,len(list(g))) for k,g in groupby(s)]",
    "Avancé"
  ],
  [
    "Cache",
    "Défis libres",
    "Retourne les clés du cache de la moins récente à la plus récente après chaque accès, capacité positive.\n\nPrécision : Le cache contient au maximum capacity clés. Un accès rend une clé la plus récente ; lorsqu’une nouvelle clé dépasse la capacité, la moins récente disparaît. Retourne l’état final du cache.",
    "def cache_access(requests,capacity):\n    pass",
    "assert cache_access(['a','b','a','c'],2)==['a','c']",
    "Relis les contraintes et essaie un exemple à la main.",
    "def cache_access(requests,capacity):\n    out=[]\n    for x in requests:\n        if x in out:\n            out.remove(x)\n        out.append(x)\n        if len(out)>capacity:\n            out.pop(0)\n    return out",
    "Avancé"
  ],
  [
    "Alertes",
    "Défis libres",
    "Retourne les intervalles d'indices inclusifs des séries consécutives dépassant strictement le seuil.\n\nPrécision : Les bornes retournées sont des indices commençant à zéro, et les deux extrémités sont incluses. Une valeur égale au seuil ne fait pas partie d’une alerte.",
    "def alerts(values,threshold):\n    pass",
    "assert alerts([0,5,6,0,7],4)==[(1,2),(4,4)]",
    "Relis les contraintes et essaie un exemple à la main.",
    "def alerts(values,threshold):\n    out=[]\n    for i,v in enumerate(values):\n        if v>threshold:\n            if out and out[-1][1]==i-1:\n                out[-1]=(out[-1][0],i)\n            else:\n                out.append((i,i))\n    return out",
    "Avancé"
  ],
  [
    "Réseau",
    "Défis libres",
    "Retourne les sommets accessibles depuis start, start compris, triés.\n\nPrécision : Un sommet est accessible si une suite de liens orientés permet de l’atteindre. Un cycle ne doit pas provoquer une boucle infinie.",
    "def reachable(graph,start):\n    pass",
    "assert reachable({'a':['b'],'b':['a','c']},'a')==['a','b','c']",
    "Relis les contraintes et essaie un exemple à la main.",
    "def reachable(graph,start):\n    seen=set()\n    todo=[start]\n    while todo:\n        n=todo.pop()\n        if n not in seen:\n            seen.add(n)\n            todo.extend(graph.get(n,[]))\n    return sorted(seen)",
    "Avancé"
  ],
  [
    "Réconciliation",
    "Défis libres",
    "Retourne les écarts non nuls de quantité entre deux inventaires (a moins b).\n\nPrécision : Une référence absente d’un inventaire a une quantité nulle. Un écart positif représente un excédent dans a ; un écart négatif un déficit.",
    "def reconcile(a,b):\n    pass",
    "assert reconcile({'x':4,'y':1},{'x':2,'z':3})=={'x':2,'y':1,'z':-3}",
    "Relis les contraintes et essaie un exemple à la main.",
    "def reconcile(a,b):\n    return {k:a.get(k,0)-b.get(k,0) for k in a.keys()|b.keys() if a.get(k,0)!=b.get(k,0)}",
    "Avancé"
  ],
  [
    "Validation",
    "Défis libres",
    "Retourne les indices des lignes dont name est vide ou age n'est pas un entier entre 0 et 120 (booléens exclus).\n\nPrécision : Les indices commencent à zéro. En Python, bool est un sous-type de int, mais True et False ne sont pas des âges valides.",
    "def validate(rows):\n    pass",
    "assert validate([{'name':'A','age':20},{'name':'','age':5},{'name':'B','age':True}])==[1,2]",
    "Relis les contraintes et essaie un exemple à la main.",
    "def validate(rows):\n    return [i for i,r in enumerate(rows) if not isinstance(r.get('name'),str) or not r['name'].strip() or type(r.get('age')) is not int or not 0<=r['age']<=120]",
    "Avancé"
  ],
  [
    "Fenêtre",
    "Défis libres",
    "Retourne la somme maximale de k éléments consécutifs, ou None si k invalide.\n\nPrécision : Une fenêtre doit contenir exactement k éléments adjacents. k est invalide s’il est inférieur à 1 ou supérieur à la longueur de xs.",
    "def peak(xs,k):\n    pass",
    "assert peak([1,5,2,4],2)==7\nassert peak([],2) is None",
    "Relis les contraintes et essaie un exemple à la main.",
    "def peak(xs,k):\n    if not 1<=k<=len(xs):\n        return None\n    cur=sum(xs[:k])\n    best=cur\n    for i in range(k,len(xs)):\n        cur+=xs[i]-xs[i-k]\n        best=max(best,cur)\n    return best",
    "Avancé"
  ],
  [
    "File d'attente",
    "Défis libres",
    "Retourne les noms triés par date croissante, puis priorité décroissante, puis nom.\n\nPrécision : Chaque tuple contient le nom, la date d’arrivée et la priorité, dans cet ordre. Une priorité numérique plus élevée passe avant une priorité plus faible à date égale.",
    "def schedule(jobs):\n    pass",
    "assert schedule([('b',1,2),('a',1,2),('c',0,1)])==['c','a','b']",
    "Relis les contraintes et essaie un exemple à la main.",
    "def schedule(jobs):\n    return [x[0] for x in sorted(jobs,key=lambda x:(x[1],-x[2],x[0]))]",
    "Avancé"
  ],
  [
    "Chemin optimal",
    "Défis libres",
    "Retourne le coût minimal dans un graphe à poids non négatifs, ou None.\n\nPrécision : Chaque lien orienté possède un coût numérique positif ou nul. Le coût d’un trajet est la somme de ses liens. Un sommet inaccessible donne None.",
    "def cost(graph,start,end):\n    pass",
    "assert cost({'a':[('b',5),('c',1)],'c':[('b',1)]},'a','b')==2\nassert cost({},'a','b') is None",
    "Relis les contraintes et essaie un exemple à la main.",
    "def cost(graph,start,end):\n    import heapq\n    q=[(0,start)]\n    seen=set()\n    while q:\n        d,n=heapq.heappop(q)\n        if n in seen:\n            continue\n        if n==end:\n            return d\n        seen.add(n)\n        for v,w in graph.get(n,[]):\n            heapq.heappush(q,(d+w,v))\n    return None",
    "Avancé"
  ],
  [
    "Monnaie",
    "Défis libres",
    "Retourne le nombre minimal de pièces (valeurs positives, réutilisables), ou -1.\n\nPrécision : Chaque valeur représente une denomination disponible en quantité illimitée. Il faut atteindre exactement amount, sans rendre de monnaie. Pour zéro, aucune pièce n’est nécessaire.",
    "def coins(values,amount):\n    pass",
    "assert coins([1,3,4],6)==2\nassert coins([2],3)==-1",
    "Relis les contraintes et essaie un exemple à la main.",
    "def coins(values,amount):\n    dp=[0]+[amount+1]*amount\n    for i in range(1,amount+1):\n        dp[i]=min([dp[i-c]+1 for c in values if c<=i]+[amount+1])\n    return dp[amount] if dp[amount]<=amount else -1",
    "Avancé"
  ],
  [
    "Rapprochement bancaire",
    "Défis libres",
    "Une entreprise reçoit des paiements partiels ou multiples. Chaque facture est un couple (identifiant, montant entier en centimes). Chaque paiement est un triplet (identifiant de transaction, identifiant de facture, montant positif). Les transactions dupliquées doivent être ignorées après leur première apparition, même si leur contenu diffère. Les paiements sans facture connue sont comptabilisés séparément. Retourne un dictionnaire contenant balances (solde signé de chaque facture, négatif si trop payé), unknown (total des paiements inconnus) et settled (identifiants des factures soldées ou trop payées, triés). Ne modifie pas les entrées.\n\nPrécision : Un centime est l’unité de calcul : 100 centimes valent un euro. Une facture est soldée lorsque son solde est inférieur ou égal à zéro.",
    "def reconcile(payments,invoices):\n    pass",
    "assert reconcile([('p1','a',30),('p1','a',30),('p2','a',80),('p3','z',5)],[('a',100),('b',20)])=={'balances':{'a':-10,'b':20},'unknown':5,'settled':['a']}\nassert reconcile([],[])=={'balances':{},'unknown':0,'settled':[]}",
    "Identifie les trois informations à maintenir pendant le traitement.",
    "def reconcile(payments,invoices):\n    balances=dict(invoices)\n    seen=set()\n    unknown=0\n    for transaction,invoice,amount in payments:\n        if transaction in seen:\n            continue\n        seen.add(transaction)\n        if invoice in balances:\n            balances[invoice]-=amount\n        else:\n            unknown+=amount\n    return {'balances':balances,'unknown':unknown,'settled':sorted(k for k,v in balances.items() if v<=0)}",
    "Avancé",
    [
      "Identifie les trois informations à maintenir pendant le traitement.",
      "Un ensemble de transactions vues et un dictionnaire de soldes évitent des recherches répétées.",
      "Initialise les soldes, parcours les paiements une seule fois, ignore les doublons, puis calcule les factures réglées."
    ],
    "Le traitement est linéaire avant le tri final. La déduplication intervient avant toute modification des soldes, ce qui garantit l’idempotence pour une même transaction."
  ],
  [
    "Planification de ressources",
    "Défis libres",
    "Un serveur dispose d'une capacité entière fixe. Chaque tâche est un quadruplet (id unique, début, fin, ressources positives), avec début strictement inférieur à fin. Traite les demandes par début croissant puis identifiant croissant. Une tâche acceptée réserve ses ressources jusqu'à sa fin exclue. Refuse toute demande dépassant la capacité disponible à son arrivée, sans interrompre les tâches déjà acceptées. Retourne les listes accepted et rejected dans l'ordre de traitement, ainsi que peak, la consommation maximale observée. Les entrées ne doivent pas être modifiées.\n\nPrécision : La capacité est une quantité de ressources simultanément utilisées, pas un nombre de tâches. Une tâche finissant à l’instant t libère ses ressources avant les demandes commençant à t.",
    "def allocate(jobs,capacity):\n    pass",
    "assert allocate([('b',0,4,3),('a',0,2,3),('c',2,5,4)],5)=={'accepted':['a','c'],'rejected':['b'],'peak':4}\nassert allocate([],2)=={'accepted':[],'rejected':[],'peak':0}",
    "Que se passe-t-il lorsqu'une tâche finit exactement au début d'une autre ?",
    "def allocate(jobs,capacity):\n    import heapq\n    active=[]\n    used=peak=0\n    accepted=[]\n    rejected=[]\n    for name,start,end,units in sorted(jobs,key=lambda j:(j[1],j[0])):\n        while active and active[0][0]<=start:\n            _,released=heapq.heappop(active)\n            used-=released\n        if used+units>capacity:\n            rejected.append(name)\n            continue\n        heapq.heappush(active,(end,units))\n        used+=units\n        peak=max(peak,used)\n        accepted.append(name)\n    return {'accepted':accepted,'rejected':rejected,'peak':peak}",
    "Avancé",
    [
      "Que se passe-t-il lorsqu'une tâche finit exactement au début d'une autre ?",
      "Conserve les tâches actives dans une file de priorité ordonnée par fin.",
      "Trie les demandes, libère toutes les tâches terminées, puis décide si la nouvelle demande tient dans la capacité."
    ],
    "La file de priorité permet de libérer les ressources sans reparcourir toutes les tâches. Complexité O(n log n)."
  ],
  [
    "Historique de modifications",
    "Défis libres",
    "Un service conserve les modifications de documents sous forme d'événements (id événement, document, version, contenu). Le contenu None représente une suppression. Les versions sont des entiers positifs. Ignore les identifiants d'événements déjà rencontrés. Pour chaque document, accepte uniquement une version strictement supérieure à la dernière version acceptée, y compris après suppression. Retourne documents (contenus actifs), versions (dernières versions, suppressions comprises) et ignored (nombre d'événements ignorés).\n\nPrécision : Une suppression retire le contenu actif mais conserve la version connue du document. Un événement ignoré compte une seule fois dans ignored.",
    "def replay(events):\n    pass",
    "assert replay([('1','a',2,'x'),('2','a',1,'y'),('3','a',3,None),('4','a',2,'z'),('4','b',1,'b')])=={'documents':{},'versions':{'a':3},'ignored':3}\nassert replay([])=={'documents':{},'versions':{},'ignored':0}",
    "Une suppression ne doit pas effacer toute la mémoire du document.",
    "def replay(events):\n    seen=set()\n    documents={}\n    versions={}\n    ignored=0\n    for event,doc,version,content in events:\n        if event in seen:\n            ignored+=1\n            continue\n        seen.add(event)\n        if version<=versions.get(doc,0):\n            ignored+=1\n            continue\n        versions[doc]=version\n        if content is None:\n            documents.pop(doc,None)\n        else:\n            documents[doc]=content\n    return {'documents':documents,'versions':versions,'ignored':ignored}",
    "Avancé",
    [
      "Une suppression ne doit pas effacer toute la mémoire du document.",
      "Sépare l'état visible des métadonnées de version.",
      "Déduplique chaque événement, vérifie sa version, puis applique la modification ou la suppression."
    ],
    "Conserver les versions des documents supprimés empêche une ancienne modification de ressusciter un document. Le traitement est linéaire en nombre d’événements."
  ],
  [
    "Propagation des incidents",
    "Défis libres",
    "Un système comporte des services et leurs dépendances. graph associe chaque service à la liste des services dont il dépend. Les services cités uniquement comme dépendances existent aussi. failed contient les services initialement en panne, éventuellement inconnus du graphe. Un service devient indisponible dès qu'au moins une de ses dépendances est indisponible. Retourne un dictionnaire associant chaque service impacté à sa distance minimale de propagation depuis une panne initiale (distance zéro pour les pannes initiales). Les cycles ne doivent pas bloquer le traitement.\n\nPrécision : Le sens des liens est important : si web dépend de api, une panne de api peut affecter web, mais une panne de web n’implique pas automatiquement une panne de api.",
    "def impact(graph,failed):\n    pass",
    "assert impact({'api':['db'],'web':['api'],'db':['web'],'other':[]},['db'])=={'db':0,'api':1,'web':2}\nassert impact({},['x'])=={'x':0}",
    "Dans quel sens une panne se propage-t-elle par rapport aux dépendances ?",
    "def impact(graph,failed):\n    from collections import defaultdict,deque\n    reverse=defaultdict(list)\n    for service,deps in graph.items():\n        for dep in deps:\n            reverse[dep].append(service)\n    distances=dict.fromkeys(failed,0)\n    queue=deque(distances)\n    while queue:\n        node=queue.popleft()\n        for service in reverse[node]:\n            if service not in distances:\n                distances[service]=distances[node]+1\n                queue.append(service)\n    return distances",
    "Avancé",
    [
      "Dans quel sens une panne se propage-t-elle par rapport aux dépendances ?",
      "Construis les relations inverses puis pars simultanément de toutes les pannes.",
      "Utilise une file FIFO et mémorise la première distance trouvée pour chaque service."
    ],
    "Le parcours en largeur multisource garantit la distance minimale. Chaque service est visité au plus une fois, même en présence de cycles."
  ]
];
