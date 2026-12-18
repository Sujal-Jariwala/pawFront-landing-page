import type { ElementType, ReactNode } from 'react';

interface Props {
  children?: ReactNode;
  as?: ElementType;
  className?: string;
  /** Modifier put on the open item. */
  itemOpen: string;
  /** Modifier put on the open item's answer wrapper. */
  panelOpen: string;
  [key: string]: unknown;
}

/**
 * A FAQ list where one answer is open at a time: opening a question closes
 * whichever was open, and tapping the open one closes it. The open/close
 * motion is CSS (each page's `--open` / `--expanded` modifiers animate the
 * answer's height); JS only moves those modifiers, because "one at a time"
 * needs `<details name>`, which the Safari 15 floor lacks.
 *
 * Renders the list's own container (`as` + `class`), so it adds no element.
 * Items mark themselves with data-accordion-item / -toggle / -panel.
 */
export default function Accordion({ as: Tag = 'div', className, itemOpen, panelOpen, children, ...rest }: Props) {
  return (
    <Tag className={className} data-accordion data-item-open={itemOpen} data-panel-open={panelOpen} {...rest}>
      {children}
    </Tag>
  );
}
