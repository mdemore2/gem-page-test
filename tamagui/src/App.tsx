import React, { useState } from 'react'
import {
  Anchor,
  Button,
  Card,
  Dialog,
  H1,
  H2,
  H3,
  Paragraph,
  ScrollView,
  Separator,
  TamaguiProvider,
  Text,
  XStack,
  YStack,
} from 'tamagui'
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Contact,
  Copy,
  Cpu,
  Github,
  Layers,
  Linkedin,
  Server,
  Share2,
  Wrench,
  X,
} from 'lucide-react'
import { tamaguiConfig } from '../tamagui.config'

type ProjectCategory = 'all' | 'fullstack' | 'hardware' | 'utilities'

interface Project {
  name: string
  category: Exclude<ProjectCategory, 'all'>
  tech: string
  description: string
  url: string
}

const PROJECTS: Project[] = [
  {
    name: 'tidalfy',
    category: 'fullstack',
    tech: 'Python · Flask',
    description:
      'Flask app to easily copy playlists between Tidal and Spotify, and vice-versa, to share with friends.',
    url: 'https://github.com/mdemore2/tidalfy',
  },
  {
    name: 'LEDispi',
    category: 'hardware',
    tech: 'Python · RPi Zero',
    description:
      'Python app running on a Raspberry Pi Zero to display live flight info for planes passing by, with Pushbullet integration.',
    url: 'https://github.com/mdemore2/LEDispi',
  },
  {
    name: 'tidal-readme',
    category: 'utilities',
    tech: 'Python · GitHub Actions',
    description:
      'GitHub Action workflow that automatically updates your GitHub profile README with your most listened to music from Tidal.',
    url: 'https://github.com/mdemore2/tidal-readme',
  },
  {
    name: 'trmnl-cors',
    category: 'utilities',
    tech: 'HTML · JavaScript',
    description:
      'Passthrough server to poll external APIs and present data to Terminus without CORS issues.',
    url: 'https://github.com/mdemore2/trmnl-cors',
  },
  {
    name: 'slo-resource-pwa',
    category: 'fullstack',
    tech: 'HTML · PWA',
    description:
      'Progressive Web App designed for San Luis Obispo local resources.',
    url: 'https://github.com/mdemore2/slo-resource-pwa',
  },
  {
    name: 'crudy-frontend / backend',
    category: 'fullstack',
    tech: 'JavaScript · Python',
    description:
      'Decoupled full-stack CRUD application pairing a JS frontend with a Python API.',
    url: 'https://github.com/mdemore2/crudy-frontend',
  },
]

const CORE_STACK = [
  'Python',
  'AI / ML',
  'JavaScript',
  'React',
  'Flask',
  'Docker',
  'Kubernetes',
  'Raspberry Pi',
]

const STRENGTHS = [
  {
    title: 'Computer & Systems Engineering',
    description:
      'U.S. Space Force officer (2d Space Launch Squadron) and AFIT graduate with published research in data-focused GPS spoofing detection.',
    icon: Cpu,
    accent: '#38bdf8',
  },
  {
    title: 'Full-Stack Web Development',
    description:
      'Building end-to-end web apps, REST backends, and Progressive Web Apps with Python, Flask, JavaScript, HTML/CSS, and React.',
    icon: Layers,
    accent: '#818cf8',
  },
  {
    title: 'Containers & Homelab Infrastructure',
    description:
      'Designing, containerizing, and self-hosting services with Docker and Kubernetes—turning complex infrastructure into reliable tooling.',
    icon: Server,
    accent: '#34d399',
  },
  {
    title: 'MLOps & Hardware Prototyping',
    description:
      'Certified in Machine Learning Engineering for Production (MLOps) and Data Science, alongside hands-on Raspberry Pi electronics builds.',
    icon: Wrench,
    accent: '#fbbf24',
  },
]

const CERTIFICATIONS = [
  'MLOps Specialization — Machine Learning Engineering for Production (Coursera)',
  'A Crash Course in Data Science — Johns Hopkins University',
  'Data Science Methodology — IBM',
  'Agile Meets Design Thinking — University of Virginia',
  'Web Development (HTML, CSS, JavaScript) — Coursera',
]

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'hardware', label: 'Hardware & IoT' },
  { id: 'utilities', label: 'Utilities' },
]

export function HomepageContent() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all')
  const [shareOpen, setShareOpen] = useState(false)
  const [toastMsg, setToastMsg] = useState<string | null>(null)

  const showToast = (message: string) => {
    setToastMsg(message)
    window.setTimeout(() => setToastMsg(null), 2200)
  }

  const handleCopyUrl = () => {
    const url = 'https://markdemore.com/'
    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(url)
        .then(() => showToast('Copied markdemore.com to clipboard'))
        .catch(() => showToast(url))
    } else {
      showToast(url)
    }
  }

  const handleDownloadVCard = () => {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'FN:Mark Demore II',
      'N:Demore;Mark;;II;',
      'TITLE:Computer Engineer & Full-Stack Developer',
      'ORG:United States Space Force - 2d Space Launch Squadron',
      'ADR;TYPE=WORK:;;Greater San Luis Obispo Area;CA;;USA',
      'URL:https://markdemore.com/',
      'URL;type=LinkedIn:https://www.linkedin.com/in/markdemore',
      'URL;type=GitHub:https://github.com/mdemore2',
      'NOTE:Computer engineer and Space Force officer building innovative solutions.',
      'END:VCARD',
    ].join('\n')

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = 'Mark_Demore_II.vcf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(link.href)
    showToast('Downloaded Mark_Demore_II.vcf')
  }

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter)

  return (
    <YStack flex={1} minHeight="100vh" backgroundColor="#070b14">
      {/* Top Navigation */}
      <XStack
        borderBottomWidth={1}
        borderBottomColor="#1e293b"
        backgroundColor="rgba(7, 11, 20, 0.9)"
        paddingVertical="$3"
        paddingHorizontal="$4"
        justifyContent="center"
        position="sticky"
        top={0}
        zIndex={40}
      >
        <XStack
          width="100%"
          maxWidth={980}
          alignItems="center"
          justifyContent="space-between"
        >
          <XStack alignItems="center" gap="$2.5">
            <YStack
              width={32}
              height={32}
              borderRadius="$3"
              backgroundColor="rgba(56, 189, 248, 0.15)"
              borderWidth={1}
              borderColor="rgba(56, 189, 248, 0.35)"
              alignItems="center"
              justifyContent="center"
            >
              <Text color="#38bdf8" fontWeight="700" fontSize="$3">
                MD
              </Text>
            </YStack>
            <Text color="#ffffff" fontWeight="600" fontSize="$4">
              Mark Demore II
            </Text>
          </XStack>

          <XStack alignItems="center" gap="$4">
            <Anchor href="#strengths" color="#cbd5e1" textDecorationLine="none">
              Strengths
            </Anchor>
            <Anchor href="#projects" color="#cbd5e1" textDecorationLine="none">
              Projects
            </Anchor>
            <Anchor href="#background" color="#cbd5e1" textDecorationLine="none">
              Background
            </Anchor>
            <Button
              size="$3"
              backgroundColor="rgba(56, 189, 248, 0.15)"
              borderColor="rgba(56, 189, 248, 0.35)"
              borderWidth={1}
              color="#7dd3fc"
              icon={<Share2 size={14} />}
              onPress={() => setShareOpen(true)}
            >
              Share
            </Button>
          </XStack>
        </XStack>
      </XStack>

      <ScrollView contentContainerStyle={{ alignItems: 'center', padding: 24 }}>
        <YStack width="100%" maxWidth={980} gap="$10" paddingVertical="$4">
          {/* Hero / Digital Business Card */}
          <Card
            bordered
            backgroundColor="#0f172a"
            borderColor="#1e293b"
            borderRadius="$6"
            padding="$6"
            gap="$5"
          >
            <XStack justifyContent="space-between" alignItems="center" flexWrap="wrap" gap="$2">
              <XStack
                alignItems="center"
                gap="$2"
                paddingHorizontal="$3"
                paddingVertical="$1.5"
                borderRadius="$10"
                backgroundColor="rgba(16, 185, 129, 0.12)"
                borderWidth={1}
                borderColor="rgba(16, 185, 129, 0.3)"
              >
                <YStack width={8} height={8} borderRadius="$10" backgroundColor="#34d399" />
                <Text color="#6ee7b7" fontSize="$2" fontWeight="600">
                  Open to Connect · San Luis Obispo, CA
                </Text>
              </XStack>
              <Text color="#94a3b8" fontSize="$2" fontFamily="$mono">
                markdemore.com
              </Text>
            </XStack>

            <YStack gap="$2.5">
              <H1 color="#ffffff" size="$9" fontWeight="800">
                Mark Demore II
              </H1>
              <Text color="#7dd3fc" fontSize="$5" fontWeight="600">
                Computer Engineer · Full-Stack Developer · U.S. Space Force Officer
              </Text>
              <Paragraph color="#cbd5e1" size="$4" maxWidth={680} lineHeight="$5">
                Computer engineer and Space Force officer building innovative solutions and
                integrating technology with real-world applications. Experienced in full-stack
                development, AI, and ML, with a hands-on passion for homelab infrastructure and
                electronics.
              </Paragraph>
            </YStack>

            {/* Primary Networking Actions */}
            <XStack flexWrap="wrap" gap="$3">
              <Anchor
                href="https://www.linkedin.com/in/markdemore"
                target="_blank"
                rel="noopener noreferrer"
                textDecorationLine="none"
              >
                <Button
                  size="$4"
                  backgroundColor="#38bdf8"
                  color="#0f172a"
                  fontWeight="700"
                  icon={<Linkedin size={16} />}
                >
                  Connect on LinkedIn
                </Button>
              </Anchor>

              <Anchor
                href="https://github.com/mdemore2"
                target="_blank"
                rel="noopener noreferrer"
                textDecorationLine="none"
              >
                <Button
                  size="$4"
                  backgroundColor="#1e293b"
                  borderColor="#334155"
                  borderWidth={1}
                  color="#ffffff"
                  fontWeight="600"
                  icon={<Github size={16} />}
                >
                  GitHub (@mdemore2)
                </Button>
              </Anchor>

              <Button
                size="$4"
                backgroundColor="#0b1120"
                borderColor="#334155"
                borderWidth={1}
                color="#e2e8f0"
                icon={<Contact size={16} />}
                onPress={handleDownloadVCard}
              >
                Save Contact (.vcf)
              </Button>

              <Button
                size="$4"
                backgroundColor="#0b1120"
                borderColor="#334155"
                borderWidth={1}
                color="#e2e8f0"
                icon={<Copy size={16} />}
                onPress={handleCopyUrl}
              >
                Copy Link
              </Button>
            </XStack>

            <Separator borderColor="#1e293b" />

            {/* Core Stack */}
            <XStack flexWrap="wrap" alignItems="center" gap="$2">
              <Text color="#94a3b8" fontSize="$2" fontWeight="600" marginRight="$1">
                Core Stack:
              </Text>
              {CORE_STACK.map((item) => (
                <YStack
                  key={item}
                  paddingHorizontal="$2.5"
                  paddingVertical="$1"
                  borderRadius="$2"
                  backgroundColor="#1e293b"
                  borderWidth={1}
                  borderColor="#334155"
                >
                  <Text color="#e2e8f0" fontSize="$2" fontFamily="$mono">
                    {item}
                  </Text>
                </YStack>
              ))}
            </XStack>
          </Card>

          {/* Core Strengths */}
          <YStack id="strengths" gap="$4">
            <YStack gap="$1">
              <H2 color="#ffffff" size="$7" fontWeight="700">
                Core Strengths
              </H2>
              <Paragraph color="#94a3b8" size="$3">
                Where aerospace systems rigor meets hands-on full-stack execution.
              </Paragraph>
            </YStack>

            <XStack flexWrap="wrap" gap="$4">
              {STRENGTHS.map((strength) => {
                const IconComp = strength.icon
                return (
                  <Card
                    key={strength.title}
                    bordered
                    backgroundColor="#0f172a"
                    borderColor="#1e293b"
                    borderRadius="$5"
                    padding="$5"
                    gap="$3"
                    flex={1}
                    minWidth={280}
                  >
                    <YStack
                      width={40}
                      height={40}
                      borderRadius="$3"
                      backgroundColor="#1e293b"
                      alignItems="center"
                      justifyContent="center"
                    >
                      <IconComp size={20} color={strength.accent} />
                    </YStack>
                    <H3 color="#ffffff" size="$5" fontWeight="600">
                      {strength.title}
                    </H3>
                    <Paragraph color="#cbd5e1" size="$3" lineHeight="$4">
                      {strength.description}
                    </Paragraph>
                  </Card>
                )
              })}
            </XStack>
          </YStack>

          {/* Selected Projects */}
          <YStack id="projects" gap="$4">
            <XStack justifyContent="space-between" alignItems="flex-end" flexWrap="wrap" gap="$3">
              <YStack gap="$1">
                <H2 color="#ffffff" size="$7" fontWeight="700">
                  Selected Projects
                </H2>
                <Paragraph color="#94a3b8" size="$3">
                  Open-source builds and experiments from GitHub.
                </Paragraph>
              </YStack>

              <XStack flexWrap="wrap" gap="$2">
                {FILTER_TABS.map((tab) => {
                  const isActive = activeFilter === tab.id
                  return (
                    <Button
                      key={tab.id}
                      size="$3"
                      backgroundColor={isActive ? '#38bdf8' : '#1e293b'}
                      color={isActive ? '#0f172a' : '#cbd5e1'}
                      fontWeight="600"
                      onPress={() => setActiveFilter(tab.id)}
                    >
                      {tab.label}
                    </Button>
                  )
                })}
              </XStack>
            </XStack>

            <XStack flexWrap="wrap" gap="$4">
              {filteredProjects.map((project) => (
                <Card
                  key={project.name}
                  bordered
                  backgroundColor="#0f172a"
                  borderColor="#1e293b"
                  borderRadius="$5"
                  padding="$5"
                  flex={1}
                  minWidth={270}
                  justifyContent="space-between"
                  gap="$4"
                >
                  <YStack gap="$2">
                    <XStack justifyContent="space-between" alignItems="center">
                      <Text color="#ffffff" fontFamily="$mono" fontWeight="700" fontSize="$4">
                        {project.name}
                      </Text>
                      <Anchor
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.name} on GitHub`}
                      >
                        <ArrowUpRight size={18} color="#94a3b8" />
                      </Anchor>
                    </XStack>
                    <Paragraph color="#cbd5e1" size="$3" lineHeight="$4">
                      {project.description}
                    </Paragraph>
                  </YStack>

                  <YStack gap="$2">
                    <Separator borderColor="#1e293b" />
                    <XStack justifyContent="space-between" alignItems="center">
                      <Text color="#38bdf8" fontFamily="$mono" fontSize="$2">
                        {project.tech}
                      </Text>
                      <Anchor
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        color="#94a3b8"
                        fontSize="$2"
                        textDecorationLine="none"
                      >
                        GitHub
                      </Anchor>
                    </XStack>
                  </YStack>
                </Card>
              ))}
            </XStack>
          </YStack>

          {/* Background & Credentials */}
          <YStack id="background" gap="$4">
            <YStack gap="$1">
              <H2 color="#ffffff" size="$7" fontWeight="700">
                Background &amp; Credentials
              </H2>
              <Paragraph color="#94a3b8" size="$3">
                Service, graduate research, and continuous technical learning.
              </Paragraph>
            </YStack>

            <XStack flexWrap="wrap" gap="$4">
              <Card
                bordered
                backgroundColor="#0f172a"
                borderColor="#1e293b"
                borderRadius="$5"
                padding="$5"
                gap="$4"
                flex={1}
                minWidth={300}
              >
                <XStack alignItems="center" gap="$2">
                  <Award size={18} color="#38bdf8" />
                  <Text color="#38bdf8" fontWeight="700" fontSize="$3">
                    EXPERIENCE &amp; EDUCATION
                  </Text>
                </XStack>

                <YStack gap="$3" borderLeftWidth={2} borderLeftColor="#334155" paddingLeft="$3">
                  <YStack gap="$1">
                    <Text color="#ffffff" fontWeight="700" fontSize="$4">
                      United States Space Force
                    </Text>
                    <Text color="#7dd3fc" fontSize="$2">
                      2d Space Launch Squadron · Officer
                    </Text>
                    <Paragraph color="#94a3b8" size="$2">
                      Supporting space launch operations and engineering initiatives on California&apos;s Central Coast.
                    </Paragraph>
                  </YStack>

                  <YStack gap="$1">
                    <Text color="#ffffff" fontWeight="700" fontSize="$4">
                      U.S. Air Force Institute of Technology (AFIT)
                    </Text>
                    <Text color="#7dd3fc" fontSize="$2">
                      2019 – 2021 · Graduate Engineering
                    </Text>
                    <Paragraph color="#94a3b8" size="$2">
                      Co-authored &ldquo;Data-Focused Methods for GPS Spoofing Detection&rdquo; (ION JNC 2021).
                    </Paragraph>
                  </YStack>
                </YStack>
              </Card>

              <Card
                bordered
                backgroundColor="#0f172a"
                borderColor="#1e293b"
                borderRadius="$5"
                padding="$5"
                gap="$3"
                flex={1}
                minWidth={300}
              >
                <XStack alignItems="center" gap="$2">
                  <BadgeCheck size={18} color="#818cf8" />
                  <Text color="#818cf8" fontWeight="700" fontSize="$3">
                    CERTIFICATIONS
                  </Text>
                </XStack>

                <YStack gap="$2.5">
                  {CERTIFICATIONS.map((cert) => (
                    <XStack key={cert} alignItems="flex-start" gap="$2">
                      <YStack
                        width={6}
                        height={6}
                        borderRadius="$10"
                        backgroundColor="#38bdf8"
                        marginTop="$2"
                      />
                      <Paragraph color="#cbd5e1" size="$3" flex={1}>
                        {cert}
                      </Paragraph>
                    </XStack>
                  ))}
                </YStack>
              </Card>
            </XStack>
          </YStack>

          {/* Footer */}
          <Card
            bordered
            backgroundColor="#0f172a"
            borderColor="#1e293b"
            borderRadius="$5"
            padding="$5"
          >
            <XStack justifyContent="space-between" alignItems="center" flexWrap="wrap" gap="$4">
              <YStack gap="$1">
                <Text color="#ffffff" fontWeight="700" fontSize="$4">
                  Let&apos;s stay in touch
                </Text>
                <Paragraph color="#94a3b8" size="$3">
                  Always happy to talk systems engineering, homelabs, full-stack web dev, or space tech.
                </Paragraph>
              </YStack>

              <XStack gap="$3">
                <Anchor
                  href="https://www.linkedin.com/in/markdemore"
                  target="_blank"
                  rel="noopener noreferrer"
                  textDecorationLine="none"
                >
                  <Button size="$3" backgroundColor="#1e293b" color="#7dd3fc" icon={<Linkedin size={14} />}>
                    LinkedIn
                  </Button>
                </Anchor>
                <Anchor
                  href="https://github.com/mdemore2"
                  target="_blank"
                  rel="noopener noreferrer"
                  textDecorationLine="none"
                >
                  <Button size="$3" backgroundColor="#1e293b" color="#e2e8f0" icon={<Github size={14} />}>
                    GitHub
                  </Button>
                </Anchor>
              </XStack>
            </XStack>
          </Card>
        </YStack>
      </ScrollView>

      {/* Share Modal */}
      <Dialog modal open={shareOpen} onOpenChange={setShareOpen}>
        <Dialog.Portal>
          <Dialog.Overlay
            key="overlay"
            backgroundColor="rgba(2, 6, 23, 0.8)"
          />
          <Dialog.Content
            bordered
            elevate
            key="content"
            backgroundColor="#0f172a"
            borderColor="#1e293b"
            borderRadius="$5"
            padding="$5"
            maxWidth={420}
            width="90%"
            gap="$4"
          >
            <XStack justifyContent="space-between" alignItems="center">
              <Dialog.Title color="#ffffff" fontSize="$6" fontWeight="700">
                Share Digital Card
              </Dialog.Title>
              <Dialog.Close asChild>
                <Button size="$2" circular icon={<X size={16} />} onPress={() => setShareOpen(false)} />
              </Dialog.Close>
            </XStack>

            <Dialog.Description color="#cbd5e1" size="$3">
              Quickly share Mark Demore II&apos;s profile at networking events or save contact details directly.
            </Dialog.Description>

            <XStack
              alignItems="center"
              justifyContent="space-between"
              backgroundColor="#0b1120"
              borderColor="#334155"
              borderWidth={1}
              borderRadius="$3"
              padding="$3"
              gap="$2"
            >
              <Text color="#7dd3fc" fontFamily="$mono" fontSize="$2" numberOfLines={1}>
                https://markdemore.com/
              </Text>
              <Button size="$2" backgroundColor="#38bdf8" color="#0f172a" fontWeight="700" onPress={handleCopyUrl}>
                Copy URL
              </Button>
            </XStack>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog>

      {/* Toast */}
      {toastMsg && (
        <YStack
          position="fixed"
          bottom={20}
          alignSelf="center"
          backgroundColor="#38bdf8"
          paddingHorizontal="$4"
          paddingVertical="$2"
          borderRadius="$4"
          zIndex={60}
        >
          <Text color="#0f172a" fontWeight="700" fontSize="$3">
            {toastMsg}
          </Text>
        </YStack>
      )}
    </YStack>
  )
}

export default function App() {
  return (
    <TamaguiProvider config={tamaguiConfig} defaultTheme="dark">
      <HomepageContent />
    </TamaguiProvider>
  )
}
