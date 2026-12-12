import { Fragment } from 'react';
import { Icon, type IconName } from '@/components/ui/Icon';
import { cn } from '@/utils/cn';
import styles from './FlowDiagram.module.css';

export interface FlowNode {
  icon: IconName;
  title: string;
  caption?: string;
  /** Dark node highlights the focus step (e.g. battery storage). */
  dark?: boolean;
  /** `soft` cream tile, `amber` solid amber tile, `orange` solid orange tile. */
  iconTone?: 'soft' | 'amber' | 'orange';
}

interface FlowDiagramProps {
  /** Text alternative describing the whole flow. */
  label: string;
  heading?: string;
  /** Each column holds one node, or several stacked nodes (e.g. two delivery routes). */
  columns: FlowNode[][];
}

/** Left-to-right process diagram that turns vertical on narrow screens. */
export function FlowDiagram({ label, heading = 'How the power flows', columns }: FlowDiagramProps) {
  return (
    <div className={styles.diagram} role="img" aria-label={label}>
      <span className={styles.heading}>{heading}</span>
      <div className={styles.flow}>
        {columns.map((column, i) => (
          <Fragment key={i}>
            {i > 0 && (
              <div className={styles.arrow} aria-hidden="true">
                <Icon name="arrowRight" size={28} />
              </div>
            )}
            <div className={cn(styles.column, column.length > 1 && styles.stacked)}>
              {column.map((node) => (
                <div key={node.title} className={cn(styles.node, node.dark && styles.dark)}>
                  <span className={cn(styles.icon, node.iconTone && styles[node.iconTone])}>
                    <Icon name={node.icon} size={30} />
                  </span>
                  <span className={styles.text}>
                    <span className={styles.title}>{node.title}</span>
                    {node.caption && <span className={styles.caption}>{node.caption}</span>}
                  </span>
                </div>
              ))}
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
