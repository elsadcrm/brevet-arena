import type { Topic } from '../types';

export const mathTopics: Topic[] = [
  {
    id: 'fractions',
    domain: 'Nombres et calculs',
    title: 'Fractions : calculer et simplifier',
    description: 'Additionner, soustraire, multiplier, diviser et comparer des fractions.',
    rule: 'Pour additionner ou soustraire des fractions, elles doivent avoir le même dénominateur. Pour multiplier, on multiplie les numérateurs entre eux et les dénominateurs entre eux. Pour diviser par une fraction non nulle, on multiplie par son inverse.',
    method: ['Cherche un dénominateur commun pour une addition ou une soustraction.', 'Effectue le calcul sur les numérateurs.', 'Simplifie la fraction si possible.', 'Pour une division, inverse la deuxième fraction puis multiplie.'],
    prerequisites: ['Multiples et diviseurs', 'Tables de multiplication', 'Nombres relatifs'],
    examUse: 'Automatismes, calculs numériques et problèmes à étapes.',
    exerciseIds: ['frac-1','frac-2','frac-3','frac-4','frac-5','frac-6','frac-7','frac-8']
  },
  {
    id: 'pourcentages',
    domain: 'Proportionnalité et fonctions',
    title: 'Pourcentages',
    description: 'Calculer une proportion, une remise, une augmentation et retrouver une valeur initiale.',
    rule: 'Calculer p % d’une quantité revient à multiplier cette quantité par p/100. Après une hausse de p %, on multiplie par 1 + p/100. Après une baisse de p %, on multiplie par 1 - p/100.',
    method: ['Repère la valeur de départ.', 'Transforme le pourcentage en nombre décimal.', 'Multiplie pour trouver la part ou applique le coefficient multiplicateur.', 'Vérifie si le résultat doit être supérieur ou inférieur à la valeur initiale.'],
    prerequisites: ['Fractions décimales', 'Nombres décimaux', 'Proportionnalité'],
    examUse: 'Automatismes, tableaux, statistiques et problèmes contextualisés.',
    exerciseIds: ['pct-1','pct-2','pct-3','pct-4','pct-5','pct-6','pct-7','pct-8']
  },
  {
    id: 'proportionnalite',
    domain: 'Proportionnalité et fonctions',
    title: 'Proportionnalité et quatrième proportionnelle',
    description: 'Reconnaître une situation proportionnelle et utiliser un coefficient ou un produit en croix.',
    rule: 'Dans une situation de proportionnalité, on passe d’une grandeur à l’autre en multipliant toujours par le même nombre : le coefficient de proportionnalité.',
    method: ['Vérifie que le rapport entre les deux grandeurs reste constant.', 'Identifie les valeurs qui correspondent.', 'Utilise le coefficient ou un produit en croix.', 'Ajoute les unités dans la réponse.'],
    prerequisites: ['Multiplication et division', 'Fractions', 'Tableaux de valeurs'],
    examUse: 'Problèmes de prix, vitesse, échelles, recettes et pourcentages.',
    exerciseIds: ['prop-1','prop-2','prop-3','prop-4','prop-5','prop-6']
  },
  {
    id: 'puissances',
    domain: 'Nombres et calculs',
    title: 'Puissances et écriture scientifique',
    description: 'Utiliser les puissances de 10 et les règles de calcul.',
    rule: 'Pour un même nombre a non nul : aᵐ × aⁿ = aᵐ⁺ⁿ ; aᵐ / aⁿ = aᵐ⁻ⁿ. L’écriture scientifique est a × 10ⁿ avec 1 ≤ |a| < 10.',
    method: ['Repère la base et l’exposant.', 'Pour un produit de puissances de même base, additionne les exposants.', 'Pour un quotient, soustrais les exposants.', 'En écriture scientifique, place la virgule pour obtenir un nombre entre 1 et 10.'],
    prerequisites: ['Multiplication', 'Division', 'Nombres décimaux'],
    examUse: 'Automatismes, ordres de grandeur et sciences.',
    exerciseIds: ['pow-1','pow-2','pow-3','pow-4','pow-5','pow-6']
  },
  {
    id: 'calcul-litteral',
    domain: 'Calcul littéral',
    title: 'Développer et réduire',
    description: 'Supprimer les parenthèses, distribuer et regrouper les termes semblables.',
    rule: 'Distributivité : k(a+b)=ka+kb. Réduire une expression consiste à regrouper les termes de même nature. Attention aux signes devant les parenthèses.',
    method: ['Repère les parenthèses.', 'Distribue le facteur à chaque terme.', 'Respecte les signes.', 'Regroupe les termes en x, puis les nombres.', 'Vérifie en remplaçant x par une valeur simple.'],
    prerequisites: ['Priorités opératoires', 'Nombres relatifs', 'Multiplication'],
    examUse: 'Automatismes, équations et problèmes de modélisation.',
    exerciseIds: ['alg-1','alg-2','alg-3','alg-4','alg-5','alg-6']
  },
  {
    id: 'pythagore',
    domain: 'Géométrie',
    title: 'Théorème de Pythagore',
    description: 'Calculer une longueur dans un triangle rectangle et rédiger une démonstration.',
    rule: 'Dans un triangle ABC rectangle en A, BC² = AB² + AC². L’hypoténuse BC est le côté opposé à l’angle droit.',
    method: ['Identifie le triangle rectangle et l’angle droit.', 'Nomme l’hypoténuse : elle est opposée à l’angle droit.', 'Écris l’égalité de Pythagore.', 'Remplace par les longueurs connues.', 'Calcule puis donne une valeur arrondie avec son unité.'],
    prerequisites: ['Carrés et racines carrées', 'Vocabulaire du triangle', 'Calcul numérique'],
    examUse: 'Calcul de longueurs, problèmes géométriques et justification.',
    exerciseIds: ['pyth-1','pyth-2','pyth-3','pyth-4']
  }
];
