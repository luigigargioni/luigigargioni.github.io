import React from 'react'

import { Portfolio } from 'hooks/usePortfolio'

type Props = { id: string; portfolio: Portfolio }

export const About = ({ id, portfolio }: Props) => (
  <section id={id} className="site-section site-section--right">
    <div className="panel reveal">
      <h2 className="kicker">02 — {portfolio.about.title}</h2>
      <p className="about-text">{portfolio.about.body}</p>
      <blockquote className="quote">
        &ldquo;{portfolio.about.quote}&rdquo;
        <cite>— {portfolio.about.quoteAuthor}</cite>
      </blockquote>
    </div>
  </section>
)
