'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useLocale, useTranslations } from 'next-intl'
import {
  RiRobot2Line,
  RiChatAiLine,
  RiFunctionLine,
  RiStore3Line,
  RiPuzzle2Line,
  RiCpuLine,
  RiImageLine,
  RiMailLine,
} from 'react-icons/ri'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardIcon,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'

/** Matches the motion used across coolha.com */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const iconMap = {
  chat: RiChatAiLine,
  execution: RiRobot2Line,
  factory: RiFunctionLine,
  marketplace: RiStore3Line,
  token_api: RiCpuLine,
  ecosystem: RiPuzzle2Line,
} as const

const featureKeys = [
  'chat',
  'execution',
  'factory',
  'marketplace',
  'token_api',
  'ecosystem',
] as const

type ShowcaseItem = {
  titleKey: string
  descKey: string
  src?: string
  width?: number
  height?: number
  enImage?: {
    src: string
    width: number
    height: number
  }
}

/** Product showcase items ordered as: AaaS, Assistant, Factory, Marketplace, Compute, Customization. */
const showcaseShots: ShowcaseItem[] = [
  {
    src: '/showcase/02-aaas.png',
    width: 1418,
    height: 736,
    titleKey: 'feature_chat_title',
    descKey: 'showcase_2_desc',
  },
  {
    src: '/showcase/01-ai-chat.png',
    width: 1436,
    height: 738,
    titleKey: 'feature_execution_title',
    descKey: 'showcase_1_desc',
  },
  {
    titleKey: 'feature_factory_title',
    descKey: 'feature_factory_desc',
  },
  {
    src: '/showcase/04-agent-market-zh.jpg',
    width: 2000,
    height: 1036,
    enImage: {
      src: '/showcase/04-agent-market-en.jpg',
      width: 2000,
      height: 1075,
    },
    titleKey: 'feature_marketplace_title',
    descKey: 'feature_marketplace_desc',
  },
  {
    titleKey: 'feature_token_api_title',
    descKey: 'feature_token_api_desc',
  },
  {
    titleKey: 'feature_ecosystem_title',
    descKey: 'feature_ecosystem_desc',
  },
]

export default function Product() {
  const t = useTranslations('product')

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#C8F237]/8 via-transparent to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center md:mb-24"
        >
          <div className="glass-panel mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-[#C8F237]">
            <RiRobot2Line className="size-4" />
            <span>{t('tag')}</span>
          </div>
          <h2 className="mx-auto max-w-3xl text-3xl font-semibold tracking-[-0.04em] text-white md:text-5xl">
            {t('subtitle')}
          </h2>
        </motion.div>

        {/* Features Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featureKeys.map((key, index) => {
            const Icon = iconMap[key]
            return (
              <motion.div
                key={key}
                initial={{ y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex"
              >
                <Card className="flex w-full flex-col">
                  <CardIcon>
                    <Icon className="size-6" />
                  </CardIcon>
                  <CardHeader>
                    <CardTitle>{t(`feature_${key}_title`)}</CardTitle>
                  </CardHeader>
                  <CardDescription className="flex-1">
                    {t(`feature_${key}_desc`)}
                  </CardDescription>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Product screens — same visual language as the rest of the site */}
      <Showcase />
    </section>
  )
}

function Showcase() {
  const t = useTranslations('product')
  const tw = useTranslations('www')
  const locale = useLocale()

  return (
    <div id="product-showcase" className="relative">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#C8F237]/5 via-transparent to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6 pt-24 md:px-12 md:pt-32">
        {/* Section header — matches the feature section above */}
        <motion.div
          initial={{ y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="glass-panel mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-[#C8F237]">
            <RiImageLine className="size-4" />
            <span>{t('showcase_eyebrow')}</span>
          </div>
        </motion.div>

        {/* Screens */}
        <div className="mt-16 space-y-14 md:mt-24 md:space-y-20">
          {showcaseShots.map((shot, index) => {
            const number = String(index + 1).padStart(2, '0')
            const image =
              locale === 'en' && shot.enImage
                ? shot.enImage
                : shot.src && shot.width && shot.height
                  ? { src: shot.src, width: shot.width, height: shot.height }
                  : undefined
            const hasImage = Boolean(image)

            return (
              <motion.div
                key={shot.titleKey}
                initial={{ y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, ease: EASE, delay: index * 0.05 }}
                className={hasImage ? undefined : 'glass-panel rounded-3xl px-6 py-7 md:px-8 md:py-8'}
              >
                <div className={`${hasImage ? 'mb-5' : ''} flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between md:gap-10`}>
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs tracking-[0.2em] text-[#C8F237]/80">
                      {number}
                    </span>
                    <h3 className="text-xl font-semibold tracking-tight text-white md:text-2xl">
                      {t(shot.titleKey)}
                    </h3>
                  </div>
                  <p className="max-w-md text-sm font-light leading-relaxed text-white/55 md:text-right md:text-base">
                    {t(shot.descKey)}
                  </p>
                </div>

                {/* same frame treatment as the rest of the site's product visuals */}
                {image && (
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="glass-panel relative overflow-hidden rounded-3xl p-2 shadow-2xl transition-colors duration-300"
                  >
                    <Image
                      src={image.src}
                      alt={`${t(shot.titleKey)} — Coolha`}
                      width={image.width}
                      height={image.height}
                      sizes="(min-width: 1024px) 1100px, 100vw"
                      loading={index === 0 ? 'eager' : 'lazy'}
                      className="w-full rounded-[1.1rem]"
                    />
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </div>

        {/* Closing call to action — same button style as the header */}
        <motion.div
          initial={{ y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mx-auto mt-20 max-w-2xl text-center md:mt-28"
        >
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-4">
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex h-12 cursor-not-allowed items-center justify-center rounded-full bg-white/[0.09] px-8 text-base font-semibold text-white/55"
            >
              {tw('launch')}
            </button>
            <Button asChild variant="outline" className="h-12 gap-2 px-7 text-base font-medium text-white/80">
              <a href="mailto:connect@coolha.com">
                <RiMailLine className="size-4" />
                <span>connect@coolha.com</span>
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
