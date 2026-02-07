# 🎵 Musique de fond

Pour une expérience optimale, ajoutez une musique de fond optimiste et énergique.

## Étapes :

1. **Téléchargez une musique libre de droits** depuis l'une de ces sources :
   - [Mixkit](https://mixkit.co/free-stock-music/) - Pas d'attribution requise
   - [Chosic](https://www.chosic.com/free-music/upbeat/) - Musique joyeuse et optimiste
   - [Uppbeat](https://uppbeat.io/browse/upbeat) - Spécialement pour les promos
   - [YouTube Audio Library](https://studio.youtube.com/) - Section "Audio Library"

2. **Renommez le fichier** en `background-music.mp3`

3. **Placez-le** dans le dossier `public/audio/`

4. **C'est tout !** La musique sera automatiquement ajoutée à la vidéo avec un volume de 30%

## Recommandations de style :

Pour une vidéo promotionnelle comme FreshPark, cherchez des musiques avec ces mots-clés :
- "Upbeat"
- "Uplifting"
- "Energetic"
- "Happy"
- "Optimistic"
- "Corporate"
- "Inspiring"

La durée idéale est d'environ **2 minutes** (la vidéo fait ~111 secondes après ralentissement).

## Ajuster le volume :

Si vous souhaitez ajuster le volume de la musique, modifiez le paramètre `volume` dans `src/Video.tsx` :

```tsx
<Audio
  src={staticFile("audio/background-music.mp3")}
  volume={0.3}  // Valeurs entre 0 (muet) et 1 (max)
  startFrom={0}
/>
```
