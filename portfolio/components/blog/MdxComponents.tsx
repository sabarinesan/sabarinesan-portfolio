import type { ComponentPropsWithoutRef } from "react";
import Link from "next/link";

function MdxH2(props: ComponentPropsWithoutRef<"h2">) {
  return (
    <h2
      {...props}
      className="mt-10 scroll-mt-24 text-balance text-2xl font-semibold tracking-tight text-navy-900"
    />
  );
}

function MdxH3(props: ComponentPropsWithoutRef<"h3">) {
  return (
    <h3
      {...props}
      className="mt-8 scroll-mt-24 text-balance text-xl font-semibold tracking-tight text-navy-900"
    />
  );
}

function MdxH4(props: ComponentPropsWithoutRef<"h4">) {
  return (
    <h4
      {...props}
      className="mt-6 scroll-mt-24 text-lg font-semibold tracking-tight text-navy-900"
    />
  );
}

function MdxParagraph(props: ComponentPropsWithoutRef<"p">) {
  return (
    <p
      {...props}
      className="mt-5 text-base leading-7 text-slate-600 sm:text-[17px] sm:leading-8"
    />
  );
}

function MdxUnorderedList(props: ComponentPropsWithoutRef<"ul">) {
  return (
    <ul
      {...props}
      className="mt-5 list-disc space-y-2.5 pl-6 text-base leading-7 text-slate-600"
    />
  );
}

function MdxOrderedList(props: ComponentPropsWithoutRef<"ol">) {
  return (
    <ol
      {...props}
      className="mt-5 list-decimal space-y-2.5 pl-6 text-base leading-7 text-slate-600"
    />
  );
}

function MdxListItem(props: ComponentPropsWithoutRef<"li">) {
  return <li {...props} className="pl-1 marker:text-navy-900" />;
}

function MdxBlockquote(props: ComponentPropsWithoutRef<"blockquote">) {
  return (
    <blockquote
      {...props}
      className="my-7 rounded-r-md border-l-[3px] border-lava-500 bg-surface-subtle py-4 pl-5 pr-5 text-base leading-7 text-navy-900 [&>p]:mt-0 [&>p]:text-navy-900"
    />
  );
}

function MdxPre(props: ComponentPropsWithoutRef<"pre">) {
  return (
    <pre
      {...props}
      className="my-6 overflow-x-auto rounded-lg border border-navy-800 bg-navy-950 p-4 font-mono text-sm leading-6 text-slate-100 sm:p-5"
    />
  );
}

function MdxCode(props: ComponentPropsWithoutRef<"code">) {
  return (
    <code
      {...props}
      className="rounded border border-border-subtle bg-surface-subtle px-1.5 py-0.5 font-mono text-[0.875em] text-navy-900 [pre_&]:border-0 [pre_&]:bg-transparent [pre_&]:p-0 [pre_&]:text-inherit"
    />
  );
}

function MdxLink({
  href = "",
  children,
  ...rest
}: ComponentPropsWithoutRef<"a">) {
  const isInternal = href.startsWith("/") || href.startsWith("#");
  const className =
    "font-medium text-lava-600 underline decoration-lava-500/40 underline-offset-4 transition-colors hover:text-lava-700 hover:decoration-lava-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava-600 rounded-sm";

  if (isInternal) {
    return (
      <Link href={href} className={className} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      {...rest}
    >
      {children}
    </a>
  );
}

function MdxTable(props: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="my-7 overflow-x-auto rounded-lg border border-border-subtle">
      <table
        {...props}
        className="w-full border-collapse text-left text-sm text-slate-600"
      />
    </div>
  );
}

function MdxThead(props: ComponentPropsWithoutRef<"thead">) {
  return (
    <thead
      {...props}
      className="border-b border-border-subtle bg-surface-subtle font-mono text-xs text-navy-900"
    />
  );
}

function MdxTh(props: ComponentPropsWithoutRef<"th">) {
  return <th {...props} className="px-4 py-3 font-semibold" />;
}

function MdxTd(props: ComponentPropsWithoutRef<"td">) {
  return (
    <td
      {...props}
      className="border-t border-border-subtle px-4 py-3 align-top"
    />
  );
}

function MdxImage({ alt = "", ...rest }: ComponentPropsWithoutRef<"img">) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...rest}
      alt={alt}
      loading="lazy"
      className="my-7 w-full rounded-lg border border-border-subtle bg-surface-subtle"
    />
  );
}

function MdxHr(props: ComponentPropsWithoutRef<"hr">) {
  return <hr {...props} className="my-10 border-border-subtle" />;
}

function MdxStrong(props: ComponentPropsWithoutRef<"strong">) {
  return <strong {...props} className="font-semibold text-navy-900" />;
}

export const mdxComponents = {
  h2: MdxH2,
  h3: MdxH3,
  h4: MdxH4,
  p: MdxParagraph,
  ul: MdxUnorderedList,
  ol: MdxOrderedList,
  li: MdxListItem,
  blockquote: MdxBlockquote,
  pre: MdxPre,
  code: MdxCode,
  a: MdxLink,
  table: MdxTable,
  thead: MdxThead,
  th: MdxTh,
  td: MdxTd,
  img: MdxImage,
  hr: MdxHr,
  strong: MdxStrong,
};
