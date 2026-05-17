# neko-rc-subscription

RevenueCat subscription module for React Native apps using `@neko-os/ui`.

## Structure

```
rcSubscription/
├── index.js                    # Public exports
├── config.js                   # API key (per-platform) + entitlement ID (env vars)
├── locales/                    # i18n translations (26 languages)
│   ├── index.js                # registerSubscriptionLocales()
│   └── <lang>.js               # One file per language
├── containers/
│   ├── SubscriptionHandler.js  # Context provider + RevenueCat init
│   ├── SubscriptionRequired.js # Hard gate (paywall or children)
│   ├── SubscriptionRequiredCTA.js # Soft gate (blur overlay + CTA)
│   └── paywall/
│       ├── Paywall.js          # Full paywall screen
│       ├── PaywallHero.js      # Hero image + title (parallax)
│       ├── PaywallFeatures.js  # Free vs Pro comparison table
│       ├── PaywallPlanCard.js  # Package selection card (radio)
│       ├── PaywallFooter.js    # Purchase + restore buttons
│       ├── PaywallReturnIcon.js # Back/close button
│       └── _request/
│           └── usePaywallActions.js # Purchase + restore logic
└── views/
    └── active/
        └── ActiveSubscriptionView.js # Subscription management screen
```

## Key Patterns

- All UI built with `@neko-os/ui` modifiers (no raw StyleSheet)
- Single `SubscriptionContext` provides state to entire tree
- API key and entitlement ID read from env vars in `config.js` (platform-specific key via `Platform.OS`)
- RevenueCat SDK configured once in `SubscriptionHandler` via `Purchases.configure()`
- Customer info updates via listener (`addCustomerInfoUpdateListener`)
- i18n namespace is `subscription` — registered externally via `registerSubscriptionLocales(i18n)`
- One `useTranslation('subscription')` per component, no aliasing

## Adding a Language

1. Create `locales/<lang>.js` exporting `subscription<LANG>` object (copy structure from `en.js`)
2. Import and add to the `locales` map in `locales/index.js`

## Customization

Paywall appearance is driven by `paywallConfig` passed to `SubscriptionHandler`:
- `title`, `subtitle` — override i18n defaults
- `image` — hero parallax image
- `features` — array of `{ label, icon?, free? }` for the comparison table

Package rendering (annual/monthly/lifetime) is automatic from RevenueCat offerings.
