import React from 'react'
import { FiArrowUpRight } from 'react-icons/fi'

import { Portfolio } from 'hooks/usePortfolio'

type Props = { id: string; portfolio: Portfolio }

/** A few selected papers, each introduced in plain words. */
export const Research = ({ id, portfolio }: Props) => (
  <section id={id} className="site-section site-section--right">
    <div className="panel reveal">
      <h2 className="kicker">04 — {portfolio.research.title}</h2>
      {portfolio.research.items.map((paper) => (
        <article className="paper" key={paper.url}>
          <p className="paper-summary">{paper.summary}</p>
          <a
            className="paper-title"
            href={paper.url}
            target="_blank"
            rel="noreferrer"
          >
            {paper.title} <FiArrowUpRight aria-hidden="true" />
          </a>
          <p className="paper-source">{paper.source}</p>
        </article>
      ))}
      <a
        className="research-all"
        href={portfolio.research.allUrl}
        target="_blank"
        rel="noreferrer"
      >
        {portfolio.research.all} <FiArrowUpRight aria-hidden="true" />
      </a>
    </div>
  </section>
)
