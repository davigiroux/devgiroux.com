import { Children, cloneElement, isValidElement } from 'react';
import type { CSSProperties, ReactElement, ReactNode } from 'react';

const delay = (ms: number) => ({ '--ink-delay': `${Math.round(ms)}ms` }) as CSSProperties;

function countWords(node: ReactNode): number {
  if (typeof node === 'string') return node.split(/\s+/).filter(Boolean).length;
  return Children.toArray(node).reduce<number>((total, child) => {
    if (isValidElement<{ children?: ReactNode }>(child)) return total + countWords(child.props.children);
    return total + (typeof child === 'string' ? countWords(child) : 0);
  }, 0);
}

/**
 * Writes the text in word by word, then runs the marker over the marked words.
 * The words stay in the page the whole time, so nothing moves and it reads the same without the animation.
 */
export function Ink({ children }: { children: ReactNode }) {
  // Short texts go word by word at a steady pace, long ones speed up to finish in about the same time.
  const step = Math.min(90, 1300 / countWords(children));
  let word = 0;

  const write = (node: ReactNode): ReactNode =>
    Children.map(node, (child) => {
      if (typeof child === 'string') {
        return child.split(/(\s+)/).map((part, i) =>
          part.trim() ? (
            <span key={i} className="ink" style={delay(word++ * step)}>
              {part}
            </span>
          ) : (
            part
          )
        );
      }
      if (!isValidElement(child)) return child;

      const element = child as ReactElement<{ children?: ReactNode; style?: CSSProperties }>;
      const content = write(element.props.children);
      // The marker and the link underlines follow once their words are written.
      return cloneElement(
        element,
        element.type === 'p' ? undefined : { style: delay(word * step + 200) },
        content
      );
    });

  return write(children);
}
