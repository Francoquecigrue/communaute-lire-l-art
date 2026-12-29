# Lire l'art

Guide de poche pour reconnaître les œuvres au musée, à l'église ou dans la rue : fiches illustrées, photos, badges, lieux, flâneries, quiz et communauté.

## Construire

```
python3 build.py
```

Crée `index.html` à partir de `src/`. Ouvrez-le dans un navigateur : tout reste alors enregistré sur l'appareil. L'enregistrement dans un compte, l'identification des photos et la communauté ne marchent que dans un artefact Claude.

## Organisation

- `src/template.html` : page, styles, code, lieux et badges
- `src/data.js.txt` : les fiches (`id|nom|catégorie|indices|…`)
- `src/works/` : titres, auteurs et sources des images
- `img/` : images des œuvres ; `figures.js` : pictogrammes
- `tests/` : tests Playwright, avec des données inventées

## Tester

```
tests/run.sh
```

Demande Node, Playwright avec Chromium, et Python 3.

## Images

Reproductions indiquées comme libres de droits par leur source. L'auteur et le lien de chaque image sont dans `src/works/` et affichés sur chaque fiche.
