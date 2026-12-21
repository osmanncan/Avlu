# Avlu Mimarlık

An architecture portfolio built with **React 19, TypeScript and Vite**. The opening photo grid unfolds as you scroll, leading into five projects across Istanbul and the Aegean coast. Each project has a dedicated section and a full-screen gallery. The interface is in Turkish.

<table>
  <tr>
    <th width="20%">Kıyı Evi</th>
    <th width="20%">Koru Evi</th>
    <th width="20%">Taş Avlu</th>
    <th width="20%">Satır Kitap</th>
    <th width="20%">Bağ Evi</th>
  </tr>
  <tr>
    <td width="20%" align="center"><img src="public/images/a-850.webp" alt="Kıyı Evi in Bodrum" width="120" height="80"></td>
    <td width="20%" align="center"><img src="public/images/b0-850.webp" alt="Koru Evi in Urla" width="120" height="80"></td>
    <td width="20%" align="center"><img src="public/images/b1-850.webp" alt="Taş Avlu in Datça" width="120" height="80"></td>
    <td width="20%" align="center"><img src="public/images/kitap0-850.webp" alt="Satır Kitap in Karaköy" width="120" height="80"></td>
    <td width="20%" align="center"><img src="public/images/bag0-850.webp" alt="Bağ Evi in Bozcaada" width="120" height="80"></td>
  </tr>
</table>

## Explore the site

- Scroll through the opening sequence or use the project index to jump to a building.
- Open a gallery and navigate with the arrow keys, on-screen controls or a swipe.
- Browse the studio’s material archive and follow a project from the site visit to handover.
- Try the contact form to see client-side validation. This is a portfolio concept with fictional contact details. The form does not send or store messages. Social icons open sample profiles within the site.

## Run locally

Use Node.js 22.13 or a newer LTS release with npm.

```sh
git clone https://github.com/osmanncan/Avlu.git
cd Avlu
npm ci
npm run dev
```

Open the local URL printed by Vite. The source `index.html` requires the development server.

| Command | Purpose |
| --- | --- |
| `npm test` | Run the form validation and social profile tests |
| `npm run build` | Check TypeScript and generate a static site in `dist/` |
| `npm run preview` | Serve the production build locally |

## Implementation

[Motion](src/motion.ts) batches scroll updates with `requestAnimationFrame` outside React’s render loop. It accounts for viewport changes and the user's reduced motion preference.

[Photo](src/ui.tsx) provides intrinsic dimensions, responsive WebP sources and lazy loading. Browsers select an image via `srcset` and `sizes`, while the full-screen gallery uses the original resolution.

| Files | What to edit |
| --- | --- |
| [data.ts](src/data.ts) · [Projects.tsx](src/Projects.tsx) | Project descriptions, image sets and gallery navigation |
| [Studio.tsx](src/Studio.tsx) | Material archive and design process |
| [contactData.ts](src/contactData.ts) · [Contact.tsx](src/Contact.tsx) | Contact details, validation and profile panels |
| [style.css](src/style.css) | Typography, layout and breakpoints |

The opening interaction was inspired by [Scroll-Based Layout Animations](https://tympanus.net/Development/ScrollBasedLayoutAnimations/) from Codrops.
