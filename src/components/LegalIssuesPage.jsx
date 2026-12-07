import Image from ".././assets/anthropic_legal.png"

function LegalIssuesPage() {
  return (
    <div className="container">
      <h1>Legal Issues</h1>

      <img src={Image} alt="Anthropic Legal" className="my-4" />

      <h2>Copyright and Intellectual Property</h2>

      <p>
        <strong>Copyright</strong> is a legal protection that gives the creator of original works exclusive control over how their orignal work 
        is used, distributed, and reproduced. This includes literary, artistic, musical, and other creative works 
        <a href="https://www.rte.ie/brainstorm/2019/1126/1095252-the-brainstorm-guide-to-intellectual-property-and-copyright/"> (Sunner 2019)</a>. 
        For a published books the copyright
        usually belongs to the author or the publisher (depending on the publishing contract), and not the person who buys the book at a shop.
      </p>
      <p>
        This brings up the legal issue between owning a physical copy of work and owning the intellectual property. Buying a paperback gives you 
        the right to read it, lend it to a friend, or sell it secondhand, but it does not give you the legal permission to scan the pages and create 
        new digital copies.
      </p>
      <p>
        When AI companies scan books to train their models, the main legal question is whether copying is classified as copyright infringement
        or if it falls under "fair use", which in the United States where these companys are doing this allows limited copying without permission
        if the new use is "transformative", meaning it adds new expression or meaning to the original work rather than merely copying it and does not harm
        the market for the original work <a href="https://www.ropesgray.com/en/insights/alerts/2025/06/from-books-to-bots-key-takeaways-from-the-anthropic-fair-use-decision-for-ai-developers"> (Sam Penti 2025)</a>.
      </p>

      <h2>The <i>Bartz v. Anthropic</i> Ruling</h2>
      <p>
        In June 2025, a U.S. federal court issued a <strong>landmark ruling</strong> in <i>Bartz v. Anthropic</i>. Unlike a regualr court ruling,
        which simply settles a dispute between parties, a landmark ruling happens when a courts decision significantly changes how existing
        law is applied, sets a major new legal precedent, or has a broad long lasting impact on society and public policy.
      </p>
      <p>
        The ruling for <i>Bartz v. Anthropic</i> was significant because it was the first time traditional copyright law was applied to book scanning for AI
        development. The ruling created a blueprint that future AI lawsuits and tech companies now have to follow. In this case the judge broke Anthropic's
        actions into three legal questions:
      </p>
       <ul className="list-disc pl-6">
        <li><strong>Training AI on books (Fair Use):</strong>
          The court ruled that using books to train an AI model was "spectacularly transformative" because the AI was learning statistical language patterns
          to generate new text rather than simply copying the content of the books.
        </li>
        <li><strong>Scanning purchased physical books (Fair Use):</strong>
          The court ruled that cutting up and scanning legally bought books to build a searchable internal library was also fair use. They argued that because
          Anthropic destroyed the physical originals, there was no net increase in copies, and the digital files were never shared outside the company.
        </li>
        <li><strong>Keeping Pirated Digital Copies (Not Fair Use):</strong>
          Before Project Panama, Anthropic had downloaded millions of pirated books for free. The court did not protect these actions under fair use,
          ruling that downloading pirated books directly stole sales from authors and publishers. (Anthropic later agreed to a $1.5 billion class action settlement
          with authors over those pirated copies, it was the largest copyright settlement in U.S. history.)
        </li>
       </ul>

       <h2>A Legal Irony: Anthropic vs. The Internet Archive</h2>

       <p>
        Comparing <i>Bartz v. Anthropic</i> with Internet Archive's own copyright battle - <i>Hachette v. Internet Archive (2024)</i>, shows a stirking
        contradiction in copyright law:
       </p>
       <ul className="list-disc pl-6">
        <li> 
          In Hachette, major book publishers sued the Internet Archive for scanning physical books and lending the digital copies to the public for free.
          Even though the Internet Archive preseved the physical books and only lent out one digital copy per physical book they owned, the U.S. Court
          of Appeals ruled in 2024 that this was <strong>not fair use</strong> becasuse free digital lending competed with the publishers eBook sales.
        </li>
        <li>
          By contrast, Anthropic destroyed millions of books and kept the scans locked inside a private, for profit system, and won their fair use defense in court.
        </li>
       </ul>
       <p>
        As a result, current copyright laws unintentionally rewards companies that destroy books for private commercial gain while penalising nonprofits that
        preserve books for public access.
       </p>
    </div>
  )
}

export { LegalIssuesPage }
