# Bull & Bear Academy · Campus IA

Campus autonome de démonstration en espagnol du Mexique, livré dans le projet public `o7digital/bullbear-academy-online`.

## Développement local

Avec Node.js 22 et Python 3 :

```sh
node --check public/campus/campus.js
node --test tests/campus.test.mjs
python3 -m http.server 4174 --bind 127.0.0.1 --directory public
```

Ouvrir http://127.0.0.1:4174/campus/ dans Firefox. Pour revenir au scénario initial (Sofía Vega, 40 %), utiliser **Reiniciar demo**.

## Déploiement

Le site statique est servi depuis `public/`, sur le projet Vercel `bullbear-academy-online`, branche `main`. L’adresse permanente, accessible sans compte Vercel, est https://bullbear-academy-online.vercel.app/.

La démo utilise des données fictives et le stockage local du navigateur. Les liens vers le catalogue et le Trading Club renvoient vers le site Academy fourni dans l’archive.
