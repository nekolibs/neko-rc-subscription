import { subscriptionCS } from './cs'
import { subscriptionDA } from './da'
import { subscriptionDE } from './de'
import { subscriptionEL } from './el'
import { subscriptionEN } from './en'
import { subscriptionES } from './es'
import { subscriptionFI } from './fi'
import { subscriptionFR } from './fr'
import { subscriptionHI } from './hi'
import { subscriptionHU } from './hu'
import { subscriptionID } from './id'
import { subscriptionIT } from './it'
import { subscriptionJA } from './ja'
import { subscriptionKO } from './ko'
import { subscriptionNL } from './nl'
import { subscriptionNO } from './no'
import { subscriptionPL } from './pl'
import { subscriptionPT } from './pt'
import { subscriptionRO } from './ro'
import { subscriptionRU } from './ru'
import { subscriptionSV } from './sv'
import { subscriptionTH } from './th'
import { subscriptionTR } from './tr'
import { subscriptionUK } from './uk'
import { subscriptionVI } from './vi'
import { subscriptionZH } from './zh'

const locales = {
  cs: subscriptionCS,
  da: subscriptionDA,
  de: subscriptionDE,
  el: subscriptionEL,
  en: subscriptionEN,
  es: subscriptionES,
  fi: subscriptionFI,
  fr: subscriptionFR,
  hi: subscriptionHI,
  hu: subscriptionHU,
  id: subscriptionID,
  it: subscriptionIT,
  ja: subscriptionJA,
  ko: subscriptionKO,
  nl: subscriptionNL,
  no: subscriptionNO,
  pl: subscriptionPL,
  pt: subscriptionPT,
  ro: subscriptionRO,
  ru: subscriptionRU,
  sv: subscriptionSV,
  th: subscriptionTH,
  tr: subscriptionTR,
  uk: subscriptionUK,
  vi: subscriptionVI,
  zh: subscriptionZH,
}

export function registerSubscriptionLocales(i18n) {
  Object.entries(locales).forEach(([lang, data]) => {
    if (i18n.resources[lang]) {
      i18n.addResources(lang, 'subscription', data)
    }
  })
}
