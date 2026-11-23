import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Gavel, LifeBuoy, Rocket, ScrollText, Server, ShieldCheck, SquareTerminal } from 'lucide-react';
import type { MDXComponents } from 'mdx/types';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Step,
    Steps,
    // Icons used in <Card icon={...}> on docs pages
    Gavel,
    LifeBuoy,
    Rocket,
    ScrollText,
    Server,
    ShieldCheck,
    SquareTerminal,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
