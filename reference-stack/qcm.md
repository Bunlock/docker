# QCM - Docker avancé - Variante B

**Durée :** 20 minutes  
**Format :** individuel, une réponse par question  
**Barème :** 20 points, un point par bonne réponse, aucun point négatif


### 1. Un conteneur écrit `/tmp/rapport.txt`, est arrêté avec `docker stop`, puis relancé avec `docker start`. Que devient le fichier ?

A. Il a disparu, car l'arrêt efface la couche écrivable  
B. Il est toujours présent, car le même conteneur garde sa couche écrivable  
C. Il a été intégré à l'image d'origine  
D. Il a été déplacé automatiquement dans un volume anonyme

### 2. Quelle commande affiche le modèle Compose final, variables interpolées, sans rien démarrer ?

A. `docker compose ps`  
B. `docker compose top`  
C. `docker compose images`  
D. `docker compose config`

### 3. Le Dockerfile de référence utilise `RUN --mount=type=cache,target=/root/.npm npm ci`. Quel est le rôle de ce cache ?

A. Rendre l'installation reproductible à la place du lockfile  
B. Copier le cache npm dans l'image finale pour accélérer le démarrage  
C. Éviter des téléchargements répétés, sans changer le graphe fixé par le lockfile  
D. Mettre à jour les dépendances vers leurs dernières versions compatibles

### 4. Comment distinguer un conteneur qui a planté d'un conteneur arrêté volontairement ?

A. En lisant l'état, le code de sortie et les événements du conteneur  
B. En reconstruisant l'image pour voir si la panne revient  
C. En supprimant le conteneur puis en le recréant depuis la même image  
D. En comparant la taille de l'image avec celle de la version précédente

### 5. Avec `docker run -p 8080:3000 mon-api`, comment un navigateur de l'hôte joint-il l'application ?

A. Par le port 3000 de l'hôte  
B. Par le port 8080 à l'intérieur du conteneur  
C. Par le port 8080 de l'hôte, transféré au port 3000 du conteneur  
D. Par n'importe quel port, car `-p` publie tous les ports de l'image

### 6. Dans Compose, une API se connecte à `localhost:5432` pour joindre le service `postgres` et échoue. Pourquoi ?

A. Dans le conteneur de l'API, `localhost` désigne ce conteneur lui-même  
B. Le port 5432 doit être publié sur l'hôte pour être joignable  
C. Un service doit être joint par le digest de son image  
D. Compose interdit les connexions directes entre services

### 7. Dans le Dockerfile de référence, quels fichiers du stage `build` se retrouvent dans le stage `runtime` ?

A. Tous les fichiers du stage `build`, car les stages sont fusionnés  
B. Les sources TypeScript et les outils de compilation  
C. Aucun, car le stage `runtime` recompile l'application  
D. Seulement ce que copie explicitement `COPY --from=build`, ici `dist`

### 8. Pourquoi `node:22` ne suffit-il pas à identifier précisément l'image livrée ?

A. Docker refuse les tags uniquement numériques  
B. Un tag peut être déplacé vers un autre manifeste  
C. Un tag désigne toujours la version la plus ancienne  
D. Un tag n'est valable que sur la machine qui l'a créé

### 9. Dans la pile de référence, le service `postgres` n'a pas de section `ports`. Quelle est la conséquence ?

A. Les API le joignent sur le réseau interne, mais aucun port de l'hôte n'y mène  
B. Les API ne peuvent plus joindre PostgreSQL  
C. Docker publie automatiquement le port 5432 sur l'hôte  
D. Les données ne sont plus écrites dans le volume

### 10. Un développeur passe un jeton npm privé avec `--build-arg NPM_TOKEN=...` et ne le retrouve pas dans le système de fichiers final. Que peut-il conclure ?

A. Le jeton est protégé, puisqu'il est absent du système de fichiers final  
B. `ARG` chiffre la valeur avant de l'enregistrer  
C. Le jeton peut encore fuiter par les métadonnées, l'historique ou les journaux de build  
D. Le jeton disparaît automatiquement à la fin de chaque stage

### 11. Une API doit cesser de recevoir du trafic quand PostgreSQL est injoignable, sans que son processus soit redémarré. Quel mécanisme exprime ce besoin ?

A. Une sonde de vivacité (liveness)  
B. Une sonde de disponibilité (readiness)  
C. Une politique `restart: always`  
D. La forme courte de `depends_on`

### 12. Quelle affirmation distingue correctement un volume nommé d'un bind mount ?

A. Le bind mount est géré par Docker ; le volume nommé expose un dossier de l'hôte  
B. Le volume nommé est chiffré ; le bind mount ne l'est pas  
C. Seul le bind mount survit à la suppression du conteneur  
D. Le volume nommé est géré par Docker ; le bind mount expose un chemin de l'hôte

### 13. Les API de la pile de référence dépendent de `migrate` avec `condition: service_completed_successfully`. Que garantit cette condition ?

A. Chaque API exécute sa propre migration au démarrage  
B. Les API démarrent dès que le conteneur `migrate` est créé  
C. Les API démarrent seulement après la fin de l'unique migration avec le code 0  
D. PostgreSQL redémarre après chaque migration réussie

### 14. `docker stop` sur une API attend toute la durée du délai d'arrêt avant que le conteneur s'arrête. Quelle cause faut-il vérifier en priorité ?

A. Le processus ne reçoit pas ou ne traite pas SIGTERM, par exemple à cause d'un `CMD` en forme shell  
B. Le port de l'API n'est pas déclaré avec `EXPOSE`  
C. Le volume PostgreSQL est presque plein  
D. L'image est référencée par un tag au lieu d'un digest

### 15. Que devient le volume nommé PostgreSQL après `docker compose down` sans aucune option ?

A. Il est supprimé avec les conteneurs  
B. Il est conservé ; seuls les conteneurs et les réseaux sont supprimés  
C. Il est vidé mais conservé  
D. Il est converti en couche d'image

### 16. Quelle preuve montre qu'une sauvegarde PostgreSQL est réellement utilisable ?

A. Le fichier `.dump` produit n'est pas vide  
B. `pg_dump` s'est terminé avec le code 0  
C. Le volume `postgres-data` existe toujours  
D. Une restauration dans une base neuve, suivie d'une requête sur les données restaurées

### 17. Sur un hôte Linux, un conteneur basé sur Debian et un conteneur basé sur Alpine s'exécutent côte à côte. Quel noyau leurs processus utilisent-ils ?

A. Chacun utilise le noyau fourni par son image  
B. Un noyau virtuel démarré pour chaque conteneur  
C. Le noyau de l'hôte, avec isolation par namespaces et limites par cgroups  
D. Aucun, car un conteneur n'exécute que du code interprété

### 18. Avec `read_only: true`, l'API échoue parce qu'elle écrit des fichiers temporaires dans `/tmp`. Quelle correction respecte le moindre privilège ?

A. Retirer `read_only: true` et `cap_drop` du service  
B. Monter `/tmp` en `tmpfs` de taille limitée  
C. Exécuter le conteneur en root  
D. Ajouter `privileged: true` au service

### 19. Le mot de passe PostgreSQL est défini dans `.env`. Après `docker compose up`, où sa valeur reste-t-elle lisible ?

A. Dans le rendu de `docker compose config` et dans l'environnement affiché par `docker inspect`  
B. Nulle part, car Compose la chiffre au démarrage  
C. Uniquement dans les couches de l'image construite  
D. Uniquement dans les journaux de PostgreSQL

### 20. Une pile Compose réussit tous ses tests sur un poste de développement. Qu'est-ce que ce résultat ne prouve pas encore ?

A. Que les services démarrent dans l'ordre déclaré sur ce poste  
B. Que la migration s'exécute sur ce poste  
C. Que le proxy répond sur le port publié de ce poste  
D. Une planification multi-noeuds et un déploiement progressif sans interruption

---
