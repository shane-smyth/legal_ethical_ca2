import anthropicBookStorage from '../assets/anthropic_book_storage.png'

function HomePage() {
  return (
    <>
      <div className="container">
        <h1>The Destruction of Books for the Development of AI</h1>
        <p className="byline">
          Shane Smyth
        </p>

        <img src={anthropicBookStorage} alt="Anthropic Book Storage"/>
        
        <h2>The Rise of AI and the Role of Training Data</h2>

        <p>
          Artifical Intelligence has moved from being studied in academic settings and having small implementations in industry,
          to becoming a widespread technology that influences many aspects of daily life. It is reshaping many industries, research,
          and everyday communications.
          AI learns by spotting patterns in massive collections of data, which often include text from books, articles, and other written sources.
          The best way to describe it is to think of it like its a toddler picking up a language; after hearing thousands of converations they
          naturally start to learn how words fit together without memorising a book on grammar
          <a href="https://www.nngroup.com/articles/ai-model-training/"> (Kohler 2025) </a>.
          AI models scan billions of examples from books, websites, images, and code to figure out how things connect.
        </p>

        <p>
          Knowing how AI models learn from vast amounts of data brings up the question of where are they getting this information from.
          In many cases, the data they use comes from publicly available sources such as websites were they use bots to scape the data for their own use.
          This raises ethical and legal questions about consent, copyright, and the potential impact on the original content creators. Many of the huge 
          companys that are spear heading the development of AI such as Anthropic, OpenAI, Amazon and Meta have gotten into hot water surrounding how they got
          their training data. Meta in particular had trained their Llama 3 model using Library Genesis or LibGen for short,
          which is described as a decades old shadow library, full of material without copyright authorisation.
          <a href="https://www.rte.ie/news/ireland/2025/0328/1504672-meta-authors/"> (O'Rourke 2025)</a>. Which caused significant controversy and debate over the ethics of using copyrighted material without permission.
        </p>

        <p>
          Although Meta had used Library Genesis for their training data, other companies like Anthropic and Amazon have also gained backlash from their methods of gathering data.
          They too use LibGen and other similar shadow libraries to gather large datasets for training, but they went one step further by buying 500,000 to two million books over a six-month period.
          <a href="https://www.washingtonpost.com/technology/2026/01/27/anthropic-ai-scan-destroy-books/"> (Schaffer et al. 2026)</a>.
        </p>


      </div>
    </>
  )
}

export { HomePage }