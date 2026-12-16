'use client'

import { createContext, useContext } from 'react'
import {
  serviceTree as staticServiceTree,
  serviceData as staticServiceData,
  allServicesList as staticAllServicesList,
  serviceFormOptions as staticServiceFormOptions,
  legacySlugMap as staticLegacySlugMap,
} from '../data/servicesData'

const defaultServicesBundle = {
  serviceTree: staticServiceTree,
  serviceData: staticServiceData,
  allServicesList: staticAllServicesList,
  serviceFormOptions: staticServiceFormOptions,
  legacySlugMap: staticLegacySlugMap,
}

const ServicesContext = createContext(defaultServicesBundle)

export function ServicesProvider({ value, children }) {
  return (
    <ServicesContext.Provider value={value || defaultServicesBundle}>
      {children}
    </ServicesContext.Provider>
  )
}

export function useServices() {
  return useContext(ServicesContext) || defaultServicesBundle
}

export function getServiceBySlugFromBundle(bundle, slug) {
  if (!slug || !bundle?.serviceData) return null
  if (bundle.serviceData[slug]) return bundle.serviceData[slug]
  const mapped = bundle.legacySlugMap?.[slug]
  if (mapped && bundle.serviceData[mapped]) return bundle.serviceData[mapped]
  return null
}

export function resolveServiceFormOptionFromBundle(bundle, queryVal) {
  if (!queryVal) return ''
  const options = bundle?.serviceFormOptions || staticServiceFormOptions
  const trimmed = String(queryVal).trim()
  if (options.includes(trimmed)) return trimmed
  const svc = getServiceBySlugFromBundle(bundle, trimmed.toLowerCase())
  if (svc && svc.formOptionLabel) return svc.formOptionLabel
  const matched = options.find((opt) =>
    opt.toLowerCase().includes(trimmed.toLowerCase()),
  )
  return matched || ''
}
