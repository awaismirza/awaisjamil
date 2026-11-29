import { AppWindow, GraduationCap, Rocket, SearchCode, Server, Smartphone, Sparkles, Terminal } from 'lucide-react'

export const services = [
  {
    icon: Terminal,
    title: 'Agent Harness Engineering',
    summary:
      'I build the shared setup behind your coding agents. An engineer can open a repository in Claude Code, Codex or Cursor and find the tools, instructions and review rules your team agreed on.',
    features: [
      'Versioned instructions and reusable agent skills',
      'MCP connections to internal tools',
      'Human approval for sensitive actions',
    ],
    tags: ['Claude Code', 'Codex', 'Cursor', 'MCP'],
  },
  {
    icon: Sparkles,
    title: 'AI Implementation',
    summary:
      'Bring a task your team repeats by hand. I work with you to build AI into the software you already use, then test the results against examples from your own workflow.',
    features: [
      'A working prototype using representative inputs',
      'Integration with your application and APIs',
      'Quality checks and a route to human review',
    ],
    tags: ['LLMs', 'APIs', 'Workflow automation'],
  },
  {
    icon: GraduationCap,
    title: 'AI Team Transformation Consulting',
    summary:
      'I help engineering leads turn individual experiments with AI into a shared way of working. We start with one repository and coach the team through a real change, from planning to code review.',
    features: [
      'A pilot workflow with a named owner',
      'Hands-on workshops using your codebase',
      'Onboarding guides your team can maintain',
    ],
    tags: ['Team training', 'Developer tooling', 'Code review'],
  },
  {
    icon: AppWindow,
    title: 'Custom Web Application Development',
    summary:
      'I build web applications around the work people need to do, from a customer booking flow to an internal operations dashboard. I design the interface and connect it to the systems behind it.',
    features: [
      'React and Angular frontends',
      'Responsive UI implementation',
      'Reusable component systems',
      'Dashboard and admin interfaces',
      'API integration',
    ],
    tags: ['React', 'Angular', 'JavaScript', 'Frontend'],
  },
  {
    icon: Smartphone,
    title: 'iOS App Development',
    summary:
      'Building practical native iOS applications with clean SwiftUI interfaces, local storage, privacy-first flows, and App Store-ready structure.',
    features: [
      'SwiftUI app interfaces',
      'Local-first data handling',
      'iCloud sync planning',
      'Notifications',
      'App Store preparation',
    ],
    tags: ['iOS', 'SwiftUI', 'Mobile Apps', 'Privacy'],
  },
  {
    icon: Rocket,
    title: 'Product MVP Development',
    summary:
      'Helping turn an idea into a usable first version with clear scope, strong UX, clean engineering, and practical product decisions.',
    features: [
      'MVP planning',
      'Feature prioritisation',
      'Clickable user flows',
      'Frontend implementation',
      'Launch-ready structure',
    ],
    tags: ['MVP', 'Product', 'UX', 'Launch'],
  },
  {
    icon: Server,
    title: 'Backend APIs & Cloud Integration',
    summary:
      'Creating and integrating backend APIs, authentication flows, cloud services, and reliable data handling for modern applications.',
    features: [
      'REST API integration',
      'Authentication flows',
      'Cloud-backed features',
      'AWS-aware architecture',
      'Data modelling',
    ],
    tags: ['APIs', 'AWS', 'Backend', 'Cloud'],
  },
  {
    icon: SearchCode,
    title: 'Technical Consulting & Code Review',
    summary:
      'Reviewing existing applications, improving architecture, cleaning up frontend structure, and helping teams make better engineering decisions.',
    features: [
      'Frontend architecture review',
      'Codebase cleanup planning',
      'Performance review',
      'Component structure improvements',
      'Practical engineering advice',
    ],
    tags: ['Consulting', 'Code Review', 'Architecture', 'Quality'],
  },
]

export const processSteps = [
  {
    title: 'Understand the problem',
    description:
      'Walk me through the task as it happens today. We identify who does it, where it gets difficult, and what would count as an improvement.',
  },
  {
    title: 'Shape the solution',
    description:
      'Pick one workflow or product feature. We agree on its scope and the examples we will use to judge whether it works.',
  },
  {
    title: 'Build and test together',
    description:
      'Put a working version in front of the people who will use it. We test real cases and use what we learn to refine the workflow or interface.',
  },
  {
    title: 'Improve and launch',
    description:
      'Prepare the release, document the decisions, and walk your team through operating and updating what we built.',
  },
]
