# Brand artwork and reference exports

These files are the original Samir Ajaj brand materials that are not currently
needed by the live website. They are kept outside public so design sources,
previews, and alternate exports are not exposed as public assets.

## Brand decisions

- Restrained amber with charcoal, supported by light neutral surfaces.
- The amber portrait badge is the canonical icon in both themes.
- Light and dark wordmarks change their text color for contrast.
- Preserve the portrait rather than introducing a competing monogram.
- Use Inter for English and Noto Sans Arabic for Arabic on the website.
- Keep clear space around the icon of roughly 12% of its width.
- Below 64px, use the portrait badge instead of the standalone portrait.

## Reference folders

- source/: original portrait master, reference palette, and original manifest.
- logo/: alternate stacked logos and raster exports.
- icons/: alternate icon sizes and reference exports.
- backgrounds/: unused light and dark hero backgrounds.
- brand-preview.png: original brand overview.

The manifest and CSS under source are reference material, not application
configuration. The active manifest is src/app/manifest.ts and active theme
tokens are in src/app/globals.css.

## Runtime assets

Current wordmarks and portrait: public/brand/logos/.
Current social images: public/brand/social/.
Current installable app icons: public/brand/icons/.
Current pattern: public/brand/pattern.svg.

Browser and Apple icons live in src/app/favicon.ico, src/app/icon.svg, and
src/app/apple-icon.png. Runtime image paths are listed in src/lib/assets.ts.
See the repository README for the complete asset layout.

Promote an alternate export into the runtime folders only when the site uses it,
and update the corresponding code reference in the same change.
