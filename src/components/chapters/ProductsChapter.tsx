export function ProductsChapter() {
  return (
    <>
      <div className="mask">
        <div className="rise chapter-section">
          <span className="chapter-kicker">Documentary Video Slot</span>

          <div
            className="border border-[rgba(20,20,20,0.22)] bg-[#EDEBE6]/60 p-3"
            data-testid="documentary-video-slot"
          >
            <div className="relative w-full aspect-video bg-[#141414] overflow-hidden">
              <iframe
                src="https://www.youtube.com/embed/6RGo590Fm6c"
                title="Group 4 — E-Waste Research Documentary Video"
                className="w-full h-full border-0 block"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <div className="flex flex-wrap items-center justify-between text-[11px] text-[#6D6A63] mt-2 gap-2">
              <span className="font-['Newsreader',Georgia,serif] italic text-[13px] text-[#141414]">
                Phim tài liệu phóng sự: Thực trạng &amp; tác hại của rác thải điện tử
              </span>
              <span className="font-semibold tracking-[0.08em] uppercase text-[#1F3FB0]">
                GROUP 4 / FPT UNIVERSITY
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mask">
        <div className="rise chapter-section pb-4 border-b border-[rgba(20,20,20,0.18)]">
          <span className="chapter-kicker">Final report</span>

          <div className="flex flex-col gap-5">
            <section className="flex flex-col gap-2">
              <h3 className="font-['Newsreader',Georgia,serif] text-[19px] leading-snug font-normal m-0 text-[#1F3FB0]">
                I. Introduction
              </h3>
              <p className="editorial-prose">
                Electronic devices appear everywhere in today&apos;s society. Cellphones, computers,
                headphones, and other similar devices are being used for school, for work, or for
                entertainment. In that cases, this items end up creating e-waste once they are worn
                out and no longer useful. If not handled correctly, e-waste has a serious impact on
                the environment due to the chemical composition, such as the mercury and lead in
                some of the materials. Throwing this type of waste in the bin will cause the
                contamination of water and soil. The goal of this research is to learn the attitude
                and behavior of students at FPT University in regards to e-waste and recycling. The
                primary goal is to address: To what extent are FPT students knowledgeable about
                e-waste? What obstacles discourage students from recycling their electronics, and
                what recommendations would increase student recycling behaviors? The research
                investigates the following five issues: students&apos; understanding of the term
                &apos;e-waste,&apos; their disposal habits of electronics, awareness of recycling
                locations, recycling barriers, and recommendations for improvements at FPT
                University.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h3 className="font-['Newsreader',Georgia,serif] text-[19px] leading-snug font-normal m-0 text-[#1F3FB0]">
                II. Research Methods
              </h3>
              <p className="editorial-prose">
                This research was conducted an online questionnaire using Google Forms. A majority
                of the survey questions (most were regarding consumer habits around technology)
                garnered 43 responses. These responses were consolidated in a series of pie charts,
                and percentages were used to describe and compare common consumer trends.
                Additionally, this research includes five questions designed to gain more
                information about students at FPT University regarding consumer behavior and
                sustainability. These questions are regarding the student&rsquo;s understanding
                and perception of electronic waste and recycling programs. The available survey
                results only contain partial responses for the new survey questions, thus this
                report uses the original 43 survey responses as the main source of data. The new
                questions are included in this research direction as supplemental research. This
                results may be considered limited for multiple reasons. First, the sample size of
                survey participants is low. Second, it is uncertain whether all survey respondents
                are affiliated with FPT University.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h3 className="font-['Newsreader',Georgia,serif] text-[19px] leading-snug font-normal m-0 text-[#1F3FB0]">
                III. Research Results
              </h3>

              <div className="flex flex-col gap-1.5">
                <h4 className="font-['Inter_Tight',sans-serif] text-[12px] font-semibold tracking-[0.06em] uppercase text-[#1F3FB0] m-0">
                  1. Common Types of E-Waste
                </h4>
                <p className="editorial-prose">
                  The survey asked participants which electronic products they usually throw away.
                </p>
                <p className="editorial-prose">
                  Old electronic devices had the highest percentage, at 41.9%. Charging cables came
                  second with 16.3%, followed by batteries at 14%. Electrical wires and old
                  microchips both accounted for 11.6%. Headphones and speakers each had around 2.3%.
                </p>
                <p className="editorial-prose">
                  These results show that old electronic devices are the most common type of
                  e-waste among the participants. Small products such as cables and batteries also
                  create a noticeable amount of waste.
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <h4 className="font-['Inter_Tight',sans-serif] text-[12px] font-semibold tracking-[0.06em] uppercase text-[#1F3FB0] m-0">
                  2. Electronic Products That People Keep
                </h4>
                <p className="editorial-prose">
                  The survey also asked which electronic products people usually keep.
                </p>
                <p className="editorial-prose">
                  Charging cables were the most commonly kept items, with 32.6%. Electrical wires
                  accounted for 20.9%, while old electronic devices represented 18.6%. Batteries made
                  up 11.6%, headphones 9.3%, old microchips 4.7% and speakers 2.3%.
                </p>
                <p className="editorial-prose">
                  This may be because people think they can use these products again in the future.
                  Some people also keep old devices because they may need their parts later.
                </p>
                <p className="editorial-prose">
                  However, keeping too many unused products can also create problems if people never
                  use or recycle them.
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <h4 className="font-['Inter_Tight',sans-serif] text-[12px] font-semibold tracking-[0.06em] uppercase text-[#1F3FB0] m-0">
                  3. Electronic Replacement Habits
                </h4>
                <p className="editorial-prose">
                  The survey asked participants whether they often replaced their electronic
                  products.
                </p>
                <p className="editorial-prose">
                  The results show that 60.5% did not replace their devices regularly, while 39.5%
                  said they did.
                </p>
                <p className="editorial-prose">
                  This means that most participants do not change their electronic products very
                  often. However, almost 40% still replace their devices regularly. This can
                  increase the amount of e-waste, especially when old products are not reused or
                  recycled.
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <h4 className="font-['Inter_Tight',sans-serif] text-[12px] font-semibold tracking-[0.06em] uppercase text-[#1F3FB0] m-0">
                  4. How People Deal with Old Electronic Products
                </h4>
                <p className="editorial-prose">
                  When asked what they did with electronic products that no longer worked, 39.5%
                  said they kept them but had no plan to use them again.
                </p>
                <p className="editorial-prose">
                  Another 30.2% kept old products for spare parts or possible future use. Meanwhile,
                  20.9% simply threw them away. The remaining answers included other ways of
                  dealing with old products.
                </p>
                <p className="editorial-prose">
                  This result shows that many people prefer keeping old electronic devices instead
                  of finding a proper way to recycle them. Although keeping some parts can be
                  useful, storing products for a long time without using them does not solve the
                  e-waste problem.
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <h4 className="font-['Inter_Tight',sans-serif] text-[12px] font-semibold tracking-[0.06em] uppercase text-[#1F3FB0] m-0">
                  5. Preferred Ways to Deal with E-Waste
                </h4>
                <p className="editorial-prose">
                  The survey also asked participants which methods they thought were suitable for
                  dealing with electronic waste.
                </p>
                <p className="editorial-prose">
                  The most popular answer was taking e-waste to special collection points, with
                  30.2%. Selling old products accounted for 20.9%. Giving products to friends or
                  family and repairing them both received 11.6%. Returning products to electronic
                  stores accounted for 9.3%.
                </p>
                <p className="editorial-prose">
                  These results show that some participants understand the importance of proper
                  e-waste disposal. They also show that selling, repairing and reusing old products
                  are useful choices.
                </p>
              </div>
            </section>

            <section className="flex flex-col gap-2">
              <h3 className="font-['Newsreader',Georgia,serif] text-[19px] leading-snug font-normal m-0 text-[#1F3FB0]">
                IV. Discuss
              </h3>
              <p className="editorial-prose">
                First, old electronic devices are regularly thrown-away products. It is easy to
                understand because technology changes quickly, and people often want to use newer
                devices. However, they still keep their old products.
              </p>
              <p className="editorial-prose">
                Second, there is a difference between knowing the correct way to deal with e-waste
                and actually doing it. For example, 30.2% of participants chose special collection
                points as a good solution, but 20.9% admitted that they simply threw their old
                electronic products away. Moreover, only 22.3% was officially collected and
                recycled. This shows that e-waste is a serious problem. At FPT University, it is
                important to understand whether students know about recycling locations and what
                makes them avoid recycling. The five research questions can help find these
                answers. However, more survey responses are needed before making clear conclusions
                about FPTU students.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h3 className="font-['Newsreader',Georgia,serif] text-[19px] leading-snug font-normal m-0 text-[#1F3FB0]">
                V. Solutions
              </h3>
              <p className="editorial-prose">
                There are several ways to improve e-waste management at FPT University.
              </p>
              <ul className="list-disc pl-5 m-0 flex flex-col gap-1.5 editorial-prose">
                <li>The university should provide more e-waste collection boxes</li>
                <li>Students should be encouraged to repair and reuse old devices.</li>
                <li>FPTU should organise more environmental activities.</li>
              </ul>
            </section>

            <section className="flex flex-col gap-2">
              <h3 className="font-['Newsreader',Georgia,serif] text-[19px] leading-snug font-normal m-0 text-[#1F3FB0]">
                VI. Conclusion
              </h3>
              <p className="editorial-prose">
                This research shows that e-waste is an important environmental issue that needs more
                attention. The survey results show that old electronic devices are commonly
                thrown-away products, while charging cables are the items people keep most often.
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
