function EthicalIssuesPage() {
  return (
    <div className="container">
      <h1>Ethical Considerations</h1>
      <h2>Preservation of Knowledge vs Technological Advancement</h2>

      <p>
        Anthropic's proccess brings up ethical conflicts: should the rapid growth of AI take priority over the preservation of physical sources 
        of human knowledge? A private digital library on a company's servers does not have the same value as a physical book. It cant be borrowed,
        shared with others, or be appreciated for any illustrations or hand written notes.
      </p>
      <p>
        Buying used books in bulk also risks destroying valuable and rare editions, out of print copies or titles that may not be easily replaceable.
        Just because Anthropic legally bought these books does not mean they should be destroyed without consideration for their cultural or historical
        value, and not just seen as disposable objects for training data.
      </p>

      <h2>The Internet Archive: An Alternative Approach to Digitisation</h2>
      <p>
        Cutting the spines off of books is not the only way to digitise them. The non-profit Internet Archive uses custom <strong>Scribe</strong> workstations
        with dual cameras to photograph pages one by one, while keeping the books binding intact 
        <a href="https://digitization.archive.org/digitization/"> (Internet Archive 2026)</a>. After the books has been scanned they are returned to a
        permanent archive and the digitised copies are made available for public access.
      </p>
      <p>
        If there is a way to digitise books at a large scale without destroying them, why is Anthropic choosing a destructive method instead? 
        Anthropic's approach prioritises efficiency and speed over the preservation of physical books, but for a multi-billion dollar company saving time does not
        easily justify the destruction of potentially valuable and historically significant books - especially when the purpose is for private gain rather than
        public benefit.
      </p>
      <iframe
        className="mx-auto block w-full max-w-[560px] aspect-video"
        src="https://www.youtube.com/embed/QThaHpkFVzw?si=aGK-wv658orNyKm6"
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />

      <h2>Do the Benefits Outweigh the Harm?</h2>
      <p>
        Utilitarianism judges actions by whether they create the greatest overall good for the greatest amount of people. From this perspective, 
        Anthropic might argue that the rapid advancement of AI technology benefits society as a whole, potentially outweighing the harm caused 
        by destroying physical books. However, this argument assumes that society wants rapid AI development but in reality many people are against
        the growth of AI. People are worried about the potential negative consequences, such as AI replacing human jobs, privacy concerns, damaging creativity or
        the environmental impact of data centers.
        You can argue that Anthropic's methods only benefit the company itself, 
        rather than society as a whole. Especially when Anthropic have not made the resources they gathered from these books publicly available.
      </p>
    </div>
  )
}

export { EthicalIssuesPage }
