import { MDXRemote, MDXRemoteProps } from "next-mdx-remote/rsc";
import React, { ReactNode } from "react";
import remarkGfm from "remark-gfm";
import { slugify as transliterate } from "transliteration";
import {
  TechStack,
  MetricRow,
  CalloutBox,
  ImageGrid,
  Callout,
  Spoiler,
  Steps,
  Step,
  Compare,
  ComparePanel,
  Checklist,
  StatGrid,
  Stat,
  Terminal,
  FileTree,
  Figure,
  Timeline,
  TimelineItem,
} from "./mdx/index";

import {
  Heading,
  HeadingLink,
  Text,
  InlineCode,
  CodeBlock,
  TextProps,
  MediaProps,
  Accordion,
  AccordionGroup,
  Table,
  Feedback,
  Button,
  Card,
  Grid,
  Row,
  Column,
  Icon,
  Media,
  SmartLink,
  List,
  ListItem,
  Line,
} from "@once-ui-system/core";

type CustomLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

function CustomLink({ href, children, ...props }: CustomLinkProps) {
  if (href.startsWith("/")) {
    return <SmartLink href={href} {...props}>{children}</SmartLink>;
  }
  if (href.startsWith("#")) {
    return <a href={href} {...props}>{children}</a>;
  }
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
}

function createImage({ alt, src, ...props }: MediaProps & { src: string }) {
  if (!src) {
    console.error("Media requires a valid 'src' property.");
    return null;
  }
  // SVGs are served directly by the browser instead of passing through the
  // image optimiser, which may reject SVG responses depending on deployment config.
  if (/\.svg(?:[?#].*)?$/i.test(src)) {
    return (
      <img
        src={src}
        alt={alt ?? ""}
        loading="lazy"
        decoding="async"
        style={{
          display: "block",
          width: "100%",
          maxWidth: "100%",
          height: "auto",
          marginTop: 8,
          marginBottom: 16,
          borderRadius: 12,
          border: "1px solid var(--neutral-alpha-medium)",
        }}
      />
    );
  }

  return (
    <Media
      marginTop="8"
      marginBottom="16"
      enlarge
      radius="m"
      border="neutral-alpha-medium"
      sizes="(max-width: 960px) 100vw, 960px"
      alt={alt}
      src={src}
      {...props}
    />
  );
}

function slugify(str: string): string {
  const strWithAnd = str.replace(/&/g, " and ");
  return transliterate(strWithAnd, {
    lowercase: true,
    separator: "-",
  }).replace(/\-\-+/g, "-");
}

function createHeading(as: "h1" | "h2" | "h3" | "h4" | "h5" | "h6") {
  const CustomHeading = ({
    children,
    ...props
  }: Omit<React.ComponentProps<typeof HeadingLink>, "as" | "id">) => {
    const slug = slugify(children as string);
    return (
      <HeadingLink marginTop="24" marginBottom="12" as={as} id={slug} {...props}>
        {children}
      </HeadingLink>
    );
  };
  CustomHeading.displayName = as;
  return CustomHeading;
}

function createParagraph({ children }: TextProps) {
  return (
    <Text
      style={{ lineHeight: "175%" }}
      variant="body-default-m"
      onBackground="neutral-medium"
      marginTop="8"
      marginBottom="12"
    >
      {children}
    </Text>
  );
}

function createInlineCode({ children }: { children: ReactNode }) {
  return <InlineCode>{children}</InlineCode>;
}

function createCodeBlock(props: any) {
  if (props.children && props.children.props && props.children.props.className) {
    const { className, children } = props.children.props;
    const language = className.replace("language-", "");
    const label = language.charAt(0).toUpperCase() + language.slice(1);
    return (
      <CodeBlock
        marginTop="8"
        marginBottom="16"
        codes={[{ code: children, language, label }]}
        copyButton={true}
      />
    );
  }
  return <pre {...props} />;
}

function createList(as: "ul" | "ol") {
  return ({ children }: { children: ReactNode }) => <List as={as}>{children}</List>;
}

function createListItem({ children }: { children: ReactNode }) {
  return <ListItem marginTop="4" marginBottom="8" style={{ lineHeight: "175%" }}>{children}</ListItem>;
}

function createHR() {
  return <Row fillWidth horizontal="center"><Line maxWidth="40" /></Row>;
}

function createTable({ children }: { children: ReactNode }) {
  return (
    <div style={{ width: "100%", overflowX: "auto", marginTop: 16, marginBottom: 20 }}>
      <table style={{
        width: "100%",
        minWidth: 480,
        borderCollapse: "collapse",
        fontSize: 13,
        lineHeight: 1.7,
        color: "var(--neutral-on-background-medium)",
      }}>
        {children}
      </table>
    </div>
  );
}

function createTableHeadCell({ children }: { children: ReactNode }) {
  return (
    <th style={{
      padding: "10px 12px",
      textAlign: "left",
      verticalAlign: "top",
      fontWeight: 600,
      color: "var(--neutral-on-background-strong)",
      background: "var(--neutral-alpha-weak)",
      borderBottom: "1px solid var(--neutral-alpha-medium)",
      whiteSpace: "nowrap",
    }}>
      {children}
    </th>
  );
}

function createTableCell({ children }: { children: ReactNode }) {
  return (
    <td style={{
      padding: "10px 12px",
      textAlign: "left",
      verticalAlign: "top",
      borderBottom: "1px solid var(--neutral-alpha-medium)",
    }}>
      {children}
    </td>
  );
}

const components = {
  p: createParagraph as any,
  h1: createHeading("h1") as any,
  h2: createHeading("h2") as any,
  h3: createHeading("h3") as any,
  h4: createHeading("h4") as any,
  h5: createHeading("h5") as any,
  h6: createHeading("h6") as any,
  img: createImage as any,
  a: CustomLink as any,
  code: createInlineCode as any,
  pre: createCodeBlock as any,
  ol: createList("ol") as any,
  ul: createList("ul") as any,
  li: createListItem as any,
  hr: createHR as any,
  table: createTable as any,
  th: createTableHeadCell as any,
  td: createTableCell as any,
  Heading,
  Text,
  CodeBlock,
  InlineCode,
  Accordion,
  AccordionGroup,
  Table,
  Feedback,
  Button,
  Card,
  Grid,
  Row,
  Column,
  Icon,
  Media,
  SmartLink,
  TechStack,
  MetricRow,
  CalloutBox,
  ImageGrid,
  Callout,
  Spoiler,
  Steps,
  Step,
  Compare,
  ComparePanel,
  Checklist,
  StatGrid,
  Stat,
  Terminal,
  FileTree,
  Figure,
  Timeline,
  TimelineItem,
};

type CustomMDXProps = MDXRemoteProps & {
  components?: typeof components;
};

export function CustomMDX(props: CustomMDXProps) {
  return (
    <MDXRemote
      options={{
        blockJS: false,
        mdxOptions: { remarkPlugins: [remarkGfm] },
      }}
      {...props}
      components={{ ...components, ...(props.components || {}) }}
    />
  );
}
