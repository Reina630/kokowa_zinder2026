## Application architecture

- Keep the six content pages in TanStack file routes and shared site chrome in the root layout, so direct links and SSR remain supported.
- Keep the imported editorial data browser-safe and likes browser-local; no database or authenticated capability exists in the supplied source.
- Import image bytes directly from src/assets for local portability; retain existing CDN pointers only as migration provenance so local runs do not depend on Lovable asset URLs.
- Use the shared Button source variant when retaining imported control appearances, so accessibility stays centralized without redesigning the source.
