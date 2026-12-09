import {additionalTests} from './data/additionalTests';
export type Exercise = [string,string,string,string,string,string,string,string?,string[]?,string?];
import {extraExercises} from './data/extraExercises';
import {finalChallenges} from './data/finalChallenges';
const exercises: Exercise[]=[
['Somme des nombres','Bases','Écris total(n) qui additionne les entiers de 1 à n.','def total(n):\n    pass','assert total(5)==15\nassert total(0)==0','Utilise range et sum.','def total(n):\n    return sum(range(1,n+1))'],
['Doublons','Listes','Écris unique(xs) qui retire les doublons en conservant l’ordre.','def unique(xs):\n    pass','assert unique([2,1,2,3])==[2,1,3]','Un dictionnaire conserve l’ordre des clés.','def unique(xs):\n    return list(dict.fromkeys(xs))'],
['Fréquences','Dictionnaires','Compte les occurrences des mots dans une chaîne.','def counts(s):\n    pass','assert counts("a b a")=={"a":2,"b":1}','Utilise split et dict.get.','def counts(s):\n    d={}\n    for w in s.split():\n        d[w]=d.get(w,0)+1\n    return d'],
['Palindrome','Chaînes','Ignore les espaces et la casse pour vérifier un palindrome.','def palindrome(s):\n    pass','assert palindrome("Esope reste ici et se repose")\nassert not palindrome("python")','Normalise puis inverse la chaîne.','def palindrome(s):\n    s=s.lower().replace(" ","")\n    return s==s[::-1]'],
['Base64','Cryptographie','Encode une chaîne UTF-8 en Base64 et retourne une chaîne.','def encode(s):\n    pass','assert encode("hello")=="aGVsbG8="','Importe base64.','import base64\ndef encode(s):\n    return base64.b64encode(s.encode()).decode()'],
['SHA-256','Cryptographie','Retourne le hash SHA-256 hexadécimal du texte.','def digest(s):\n    pass','assert digest("abc")=="ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"','Utilise hashlib et hexdigest.','import hashlib\ndef digest(s):\n    return hashlib.sha256(s.encode()).hexdigest()'],
['César','Cryptographie','Décale les lettres minuscules ASCII de k positions, conserve les autres caractères.','def caesar(s,k):\n    pass','assert caesar("xyz!",3)=="abc!"','Utilise ord, chr et modulo 26.','def caesar(s,k):\n    return "".join(chr((ord(c)-97+k)%26+97) if "a"<=c<="z" else c for c in s)'],
['Panier','Cas pratiques','Calcule le total des couples (prix, quantité).','def basket(items):\n    pass','assert basket([(5,2),(3,4)])==22','Utilise une expression génératrice.','def basket(items):\n    return sum(p*q for p,q in items)']
];
const beginnerSolutions = [
  "def total(n):\n    result = 0\n    for number in range(1, n + 1):\n        result += number\n    return result",
  "def unique(xs):\n    seen = set()\n    result = []\n    for value in xs:\n        if value not in seen:\n            seen.add(value)\n            result.append(value)\n    return result",
  "def counts(s):\n    frequencies = {}\n    for word in s.split():\n        frequencies[word] = frequencies.get(word, 0) + 1\n    return frequencies",
  "def palindrome(s):\n    normalized = s.lower().replace(' ', '')\n    reversed_text = normalized[::-1]\n    return normalized == reversed_text",
  "import base64\n\n\ndef encode(s):\n    text_bytes = s.encode('utf-8')\n    encoded_bytes = base64.b64encode(text_bytes)\n    return encoded_bytes.decode('ascii')",
  "import hashlib\n\n\ndef digest(s):\n    text_bytes = s.encode('utf-8')\n    hash_object = hashlib.sha256(text_bytes)\n    return hash_object.hexdigest()",
  "def caesar(s, k):\n    result = []\n    for character in s:\n        if 'a' <= character <= 'z':\n            position = ord(character) - ord('a')\n            shifted = (position + k) % 26\n            character = chr(ord('a') + shifted)\n        result.append(character)\n    return ''.join(result)",
  "def basket(items):\n    total = 0\n    for price, quantity in items:\n        total += price * quantity\n    return total"
];
beginnerSolutions.forEach((solution, index) => { exercises[index][6] = solution; });
exercises.push(...extraExercises);
const trainingCount=exercises.length;exercises.push(...finalChallenges);

exercises.forEach((exercise, index) => { if (additionalTests[index]) exercise[4] += '\n' + additionalTests[index]; });
export {exercises,trainingCount};