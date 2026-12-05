import { useState } from "react";

const assetPathPrefix = "./assets";
const imgAnantachaiSaothong0DkdtsfbXc8Unsplash1 = `${assetPathPrefix}/69701.png`;
const imgAnantachaiSaothong0DkdtsfbXc8Unsplash2 = `${assetPathPrefix}/01bc0.png`;
const imgStar = `${assetPathPrefix}/474a6.png`;
const imgPeople = `${assetPathPrefix}/7ee54.png`;
const imgScreenshot202612050932511 = `${assetPathPrefix}/38ea0.png`;
const imgWhatsApp = `${assetPathPrefix}/85dff.png`;
const imgInstagram = `${assetPathPrefix}/37f48.png`;
const imgTikTok = `${assetPathPrefix}/bc057.png`;
const imgLinkedIn = `${assetPathPrefix}/4b37d.png`;
const imgRectangle5 = `${assetPathPrefix}/32001.svg`;
const imgGroup2 = `${assetPathPrefix}/cf0fb.svg`;
const imgVector6 = `${assetPathPrefix}/520f5.svg`;
const imgVector7 = `${assetPathPrefix}/fadf8.svg`;
const imgVector4 = `${assetPathPrefix}/d4ae3.svg`;
const imgVector3 = `${assetPathPrefix}/d46f8.svg`;
const imgVector2 = `${assetPathPrefix}/61a6e.svg`;
const imgFrame54 = `${assetPathPrefix}/7e4b6.svg`;
const imgVector8 = `${assetPathPrefix}/040cd.svg`;
const imgGroup1 = `${assetPathPrefix}/ce872.svg`;
const imgRectangle1 = `${assetPathPrefix}/3dc75.svg`;
const imgGroup3 = `${assetPathPrefix}/9a5e4.svg`;
const imgGroup4 = `${assetPathPrefix}/5b58c.svg`;
const imgLine1 = `${assetPathPrefix}/51df6.svg`;
const imgGroup5 = `${assetPathPrefix}/a250e.svg`;
const imgGroup6 = `${assetPathPrefix}/bc0e1.svg`;
const imgGroup7 = `${assetPathPrefix}/10f56.svg`;
const imgPlus = `${assetPathPrefix}/5a5e5.svg`;
const imgMinus = `${assetPathPrefix}/67a44.svg`;
const imgRectangle6 = `${assetPathPrefix}/ae564.svg`;
const imgGroup8 = `${assetPathPrefix}/190d2.svg`;
const imgGroup9 = `${assetPathPrefix}/fa24c.svg`;
const imgGroup10 = `${assetPathPrefix}/3d4fe.svg`;
const imgVector1 = `${assetPathPrefix}/27c18.svg`;
const imgLine3 = `${assetPathPrefix}/07e77.svg`;

const faqs = [
  {
    question: "Can a digital marketer legally work from Thailand?",
    answer: "A digital marketer earning income from overseas clients or employers can apply for the DTV, which covers remote and freelance work as an eligible activity. However, the DTV does not permit working for Thai companies, which requires a work permit. The legality of your specific arrangement depends on your income source and visa type; Issa Compass can confirm which path fits your situation before you apply.",
  },
  {
    question: "What is the Destination Thailand Visa (DTV) and how long can a digital marketer stay?",
    answer: "A digital marketer earning income from overseas clients or employers can apply for the DTV, which covers remote and freelance work as an eligible activity. However, the DTV does not permit working for Thai companies, which requires a work permit. The legality of your specific arrangement depends on your income source and visa type; Issa Compass can confirm which path fits your situation before you apply.",
  },
  {
    question: "How much does a Thailand visa for a digital marketer cost through Issa Compass?",
    answer: "Issa Compass publishes its bundled pricing on its website and app. The bundled price includes both the government fee and Issa Compass's service fee. Visit Issa Compass for the current breakdown by visa type.",
  },
  {
    question: "Does the Issa Compass money-back guarantee cover the government visa fee?",
    answer: "No. The government visa fee is paid to the embassy and is not refunded. If Issa Compass files a pre-qualified Full Service visa application for you and it is not approved, Issa refunds its service fee. Government and embassy fees are never refundable. If applicable, course fee refunds follow partner policies. Terms apply.",
  },
  {
    question: "Can I convert a tourist visa to a DTV while inside Thailand?",
    answer: "The DTV can only be applied for from outside Thailand at a Thai embassy or consulate. In-country conversion to a DTV is not available. If you are currently in Thailand on a tourist visa, you can apply for a DTV after your current visa expires or you can cancel your existing visa before applying for the new visa. Each province sets its own rules and document requirements for visa applications; consult the immigration office of the specific province where you live for requirements in your area.",
  },
  {
    question: "How long does a DTV application take to process?",
    answer: "Processing times vary by embassy and individual application circumstances. Some embassies are meaningfully faster than others. Check the Issa Compass app for current estimates for your specific embassy and visa category.",
  },
  {
    question: "Does Issa Compass also handle DTV partner packages for digital marketers who want an activity qualifier?",
    answer: "Yes. Issa Compass offers soft power DTV packages, including Muay Thai or Thai cooking course enrollment. All-inclusive packages that include document assistance start at 10,000 THB plus government fees, while the DTV visa processing service alone is available for applicants who are already enrolled in a course. Issa Compass currently focuses on soft power qualifying activities for its packages, though remote work and workcation are also valid DTV bases.",
  },
];

type Component1Props = {
  className?: string;
  property1?: "Frame 1";
};

function Component1({ className, property1 = "Frame 1" }: Component1Props) {
  return (
    <button className={className || "bg-[#eef7f0] content-stretch flex gap-[2px] h-[31px] items-center justify-center px-[10px] relative rounded-[89px] w-[104px]"} data-node-id="1:126">
      <div className="bg-white border border-[#d1e8de] border-solid content-stretch flex h-[23px] items-center justify-center relative rounded-[89px] shrink-0 w-[47px]" data-node-id="1:127">
        <p className="[word-break:break-word] font-['Manrope:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[#2d5f4a] text-[10px] text-left uppercase whitespace-nowrap" data-node-id="1:128">
          USD
        </p>
      </div>
      <div className="bg-[#d0e5dc] border border-[#c9ded5] border-solid content-stretch flex h-[23px] items-center justify-center relative rounded-[89px] shrink-0 w-[47px]" data-node-id="1:129">
        <p className="[word-break:break-word] font-['Manrope:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[#98bfaf] text-[10px] text-left uppercase whitespace-nowrap" data-node-id="1:130">
          THB
        </p>
      </div>
    </button>
  );
}

export default function Redesigned() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="bg-white relative size-full" data-node-id="1:136" data-name="REDESIGNED">
      <div className="absolute h-[5073px] left-0 right-[-8px] top-[455px]" data-node-id="1:137">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle5} />
      </div>
      <div className="-translate-x-1/2 absolute left-[calc(50%+513.5px)] size-[575px] top-[4618px]" data-node-id="1:138">
        <div className="absolute inset-[-6.26%_-6.96%_-7.65%_-6.96%]">
          <img alt="" className="block max-w-none size-full" src={imgGroup2} />
        </div>
      </div>
      <div className="-translate-x-1/2 absolute h-[8007px] left-[calc(50%+0.5px)] top-[103px] w-[1115px]" data-node-id="1:142">
        <div className="absolute flex h-[1281px] items-center justify-center left-[-270px] top-[874px] w-[368px]" data-node-id="1:143">
          <div className="-scale-y-100 flex-none rotate-180">
            <div className="h-[1281px] relative w-[368px]">
              <div className="absolute inset-[-0.49%_-1.1%_-1.43%_-2.94%]">
                <img alt="" className="block max-w-none size-full" src={imgVector6} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute h-[1468.5px] left-[1003px] top-[666px] w-[381.524px]" data-node-id="1:144">
          <div className="absolute inset-[-0.47%_-1.61%_-1.49%_-4.61%]">
            <img alt="" className="block max-w-none size-full" src={imgVector7} />
          </div>
        </div>
        <div className="absolute h-[717px] left-[-42px] top-0 w-[1198px]" data-node-id="1:145">
          <div className="absolute h-[681px] left-0 overflow-clip right-0 top-0" data-node-id="1:146">
            <div className="-translate-x-1/2 absolute h-[657px] left-[calc(50%+0.5px)] rounded-[38px] top-[24px] w-[1115px]" data-node-id="1:147" data-name="anantachai-saothong-0DKDTSFBXc8-unsplash 1">
              <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[38px]">
                <img alt="" className="absolute max-w-none object-bottom rounded-[38px] size-full" src={imgAnantachaiSaothong0DkdtsfbXc8Unsplash1} />
                <div className="absolute inset-0 rounded-[38px]" style={{ backgroundImage: "linear-gradient(180.03113409944478deg, rgb(255, 255, 255) 11.375%, rgba(255, 255, 255, 0) 37.897%, rgba(172, 245, 153, 0) 99.954%)" }} />
              </div>
            </div>
            <div className="absolute h-[468px] left-[28px] top-0 w-[456px]" data-node-id="1:148">
              <div className="absolute inset-[-7.22%_-7.43%_-7.22%_-7.42%]">
                <img alt="" className="block max-w-none size-full" src={imgVector4} />
              </div>
            </div>
            <div className="-translate-x-1/2 absolute flex h-[444.645px] items-center justify-center left-[calc(50%+304.04px)] top-[91px] w-[1048.078px]" data-node-id="1:149">
              <div className="-scale-y-100 flex-none rotate-[170.68deg]">
                <div className="h-[283.947px] relative w-[1015.5px]">
                  <div className="absolute inset-[-4.45%_-0.92%_-4.6%_-0.21%]">
                    <img alt="" className="block max-w-none size-full" src={imgVector3} />
                  </div>
                </div>
              </div>
            </div>
            <div className="-translate-x-1/2 absolute h-[369px] left-[calc(50%+196.5px)] rounded-[38px] top-[24px] w-[723px]" data-node-id="1:150" data-name="anantachai-saothong-0DKDTSFBXc8-unsplash 1">
              <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none rounded-[38px] size-full" src={imgAnantachaiSaothong0DkdtsfbXc8Unsplash2} />
            </div>
            <div className="-translate-x-1/2 absolute h-[320.169px] left-[calc(50%-240.47px)] top-[296.5px] w-[819.05px]" data-node-id="1:151">
              <div className="absolute inset-[-1.82%_-1.24%_-4.44%_-0.3%]">
                <img alt="" className="block max-w-none size-full" src={imgVector2} />
              </div>
            </div>
            <div className="-translate-x-1/2 absolute h-[336px] left-[calc(50%+50.5px)] top-[57px] w-[965px]" data-node-id="1:152">
              <p className="[word-break:break-word] absolute font-['Manrope:ExtraBold'] font-extrabold leading-[0] left-[7px] text-[#2d5f4a] text-[56px] top-0 w-[501px] whitespace-pre-wrap" data-node-id="1:153">
                <span className="leading-[normal]">{`The `}</span>
                <span className="leading-[normal] text-[#163025]">{`Right `}</span>
                <span className="leading-[normal]">{`Thailand Visa    for`}</span>
              </p>
              <p className="[word-break:break-word] absolute font-['Manrope:ExtraBold'] font-extrabold leading-[normal] left-[449px] text-[#1e1e1e] text-[56px] top-[135px] w-[516px]" data-node-id="1:154">
                Digital Marketers
              </p>
              <div className="absolute border-0 border-[#88ad9d] border-solid content-stretch flex h-[56px] items-center justify-center left-0 px-[40px] py-[10px] rounded-[67px] top-[280px]" data-node-id="1:155" style={{ backgroundImage: "linear-gradient(96.1583775306886deg, rgb(72, 231, 51) 3.8009%, rgb(72, 231, 51) 55.762%, rgb(75, 217, 172) 98.815%)" }}>
                <p className="[word-break:break-word] font-['Manrope:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[20px] text-white whitespace-nowrap" data-node-id="1:156">
                  Start Application
                </p>
              </div>
              <p className="[word-break:break-word] absolute font-['Manrope:Light'] font-light leading-[normal] left-[7px] text-[#163025] top-[177px] w-[269px] text-[12px]" data-node-id="1:157">
                Issa Compass checks every document against immigration requirements before submission, so your application is ready the first time.
              </p>
            </div>
          </div>
        </div>
        <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[35px] items-center left-[calc(50%-0.5px)] top-[1142px] w-[1028px]" data-node-id="1:159">
          <p className="[word-break:break-word] font-['Manrope:ExtraBold'] font-extrabold leading-[normal] min-w-full relative shrink-0 text-[#60927d] text-[20px] text-center uppercase w-[min-content]" data-node-id="1:160">
            Visa Options
          </p>
          <p className="[word-break:break-word] font-['Manrope:Medium'] font-medium leading-[normal] relative shrink-0 text-[#0b1812] text-[40px] text-center w-[596px]" data-node-id="1:161">
            Which visa do digital marketers in Thailand actually use?
          </p>
          <div className="content-stretch flex gap-[35px] h-[555px] items-end justify-center relative shrink-0 w-full" data-node-id="1:162">
            <div className="bg-white border-2 border-[#afc9be] border-solid content-stretch flex flex-col gap-[35px] h-[521px] items-center px-[24px] py-[15px] relative rounded-[26px] shrink-0 w-[300px]" data-node-id="1:163">
              <div className="border-[#88ad9d] border-b border-dashed content-stretch flex gap-[10px] items-center justify-center p-[10px] relative shrink-0 w-full" data-node-id="1:164">
                <p className="[word-break:break-word] font-['Manrope:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[#163025] text-[20px] uppercase whitespace-nowrap" data-node-id="1:165">
                  DTV
                </p>
                <div className="bg-[#eefff3] border border-[#beddd0] border-solid content-stretch flex h-[19px] items-center justify-center relative rounded-[22px] shrink-0 w-[37px]" data-node-id="1:166">
                  <p className="[word-break:break-word] font-['Manrope:Bold'] font-bold leading-[normal] relative shrink-0 text-[#60927d] text-[11px] whitespace-nowrap" data-node-id="1:167">
                    DIY
                  </p>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[18px] items-start leading-[normal] relative shrink-0 text-[#163025] w-full" data-node-id="1:168">
                <p className="font-['Manrope:Light'] font-light relative shrink-0 w-full text-[12px]" data-node-id="1:169">
                  Eligible For
                </p>
                <p className="font-['Manrope:Regular'] font-normal relative shrink-0 text-[18px] w-full" data-node-id="1:170">
                  Remote / freelance digital marketers with an overseas income source
                </p>
              </div>
              <div className="[word-break:break-word] border-[#60927d] border-b border-dashed content-stretch flex flex-col gap-[18px] items-start leading-[normal] overflow-clip pb-[15px] relative shrink-0 text-[#163025] w-full" data-node-id="1:171">
                <p className="font-['Manrope:Light'] font-light relative shrink-0 w-full text-[12px]" data-node-id="1:172">
                  Validity
                </p>
                <p className="font-['Manrope:Regular'] font-normal relative shrink-0 text-[18px] w-full" data-node-id="1:173">
                  5 years, multiple entry
                </p>
              </div>
              <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[normal] relative shrink-0 text-[#163025] text-[18px] w-full" data-node-id="1:174">
                The DTV permits remote and freelance work from overseas sources; consult Issa Compass to confirm your specific work arrangement qualifies
              </p>
            </div>
            <div className="bg-white border-2 border-[#afc9be] border-solid content-stretch flex flex-col gap-[35px] h-[521px] items-center px-[25px] py-[15px] relative rounded-[26px] shrink-0 w-[300px]" data-node-id="1:175">
              <div className="border-[#60927d] border-b border-dashed content-stretch flex items-center justify-center p-[10px] relative shrink-0 w-full" data-node-id="1:176">
                <p className="[word-break:break-word] font-['Manrope:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[#163025] text-[20px] uppercase whitespace-nowrap" data-node-id="1:177">
                  Non-B
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[18px] items-start leading-[normal] relative shrink-0 text-[#163025] w-full" data-node-id="1:178">
                <p className="font-['Manrope:Light'] font-light relative shrink-0 w-full text-[12px]" data-node-id="1:179">
                  Eligible For
                </p>
                <p className="font-['Manrope:Regular'] font-normal relative shrink-0 text-[18px] w-full" data-node-id="1:180">
                  Digital marketers employed by a Thailand-based company
                </p>
              </div>
              <div className="[word-break:break-word] border-[#60927d] border-b border-dashed content-stretch flex flex-col gap-[18px] items-start leading-[normal] pb-[15px] relative shrink-0 text-[#163025] w-full" data-node-id="1:181">
                <p className="font-['Manrope:Light'] font-light relative shrink-0 w-full text-[12px]" data-node-id="1:182">
                  Validity
                </p>
                <p className="font-['Manrope:Regular'] font-normal relative shrink-0 text-[18px] w-full" data-node-id="1:183">
                  1 year (renewable)
                </p>
              </div>
              <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[normal] relative shrink-0 text-[#163025] text-[18px] w-full" data-node-id="1:184">
                Requires a Thai work permit; consult Issa Compass for current rules
              </p>
            </div>
            <div className="bg-white border-2 border-[#afc9be] border-solid content-stretch flex flex-col gap-[35px] h-[521px] items-center px-[25px] py-[15px] relative rounded-[26px] shrink-0 w-[300px]" data-node-id="1:185">
              <div className="border-[#60927d] border-b border-dashed content-stretch flex items-center justify-center p-[10px] relative shrink-0 w-[250px]" data-node-id="1:186">
                <p className="[word-break:break-word] font-['Manrope:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[#163025] text-[20px] uppercase whitespace-nowrap" data-node-id="1:187">
                  Tourist Visa
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[18px] items-start relative shrink-0 text-[#163025] w-full" data-node-id="1:188">
                <p className="font-['Manrope:Light'] font-light h-[27px] leading-[normal] relative shrink-0 w-full text-[12px]" data-node-id="1:189">
                  Eligible For
                </p>
                <div className="font-['Manrope:Regular'] font-normal leading-[0] relative shrink-0 text-[18px] w-full" data-node-id="1:190">
                  <p className="leading-[normal] mb-0">Short-stay only.</p>
                  <p className="leading-[normal]">Not a long-term solution</p>
                </div>
              </div>
              <div className="[word-break:break-word] border-[#60927d] border-b border-dashed content-stretch flex flex-col gap-[18px] items-start leading-[normal] pb-[15px] relative shrink-0 text-[#163025] w-full" data-node-id="1:191">
                <p className="font-['Manrope:Light'] font-light relative shrink-0 w-full text-[12px]" data-node-id="1:192">
                  Validity
                </p>
                <p className="font-['Manrope:Regular'] font-normal relative shrink-0 text-[18px] w-full" data-node-id="1:193">
                  60 days per entry, extendable once by 30 days
                </p>
              </div>
              <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[normal] min-w-full relative shrink-0 text-[#163025] text-[18px] w-[min-content]" data-node-id="1:194">
                No work authorization
              </p>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Manrope:Light'] font-light leading-[normal] relative shrink-0 text-[#2d5f4a] w-[970px] text-[14px]" data-node-id="1:195">
            Prefer the DIY plan? Explore DTV →
          </p>
          <div className="bg-[#269466] content-stretch flex h-[56px] items-center justify-center px-[40px] py-[10px] relative rounded-[67px] shrink-0" data-node-id="1:196">
            <p className="[word-break:break-word] font-['Manrope:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[20px] text-white whitespace-nowrap" data-node-id="1:197">
              Find My Visa
            </p>
          </div>
        </div>
        <div className="-translate-x-1/2 absolute h-[546px] left-1/2 top-[596px] w-[803px]" data-node-id="1:198">
          <div className="-translate-x-1/2 absolute h-[546px] left-[calc(50%+205.5px)] top-0 w-[638px]" data-node-id="1:199">
            <div className="absolute inset-[-2.82%_0_-4.96%_-3.04%]">
              <img alt="" className="block max-w-none size-full" src={imgFrame54} />
            </div>
          </div>
          <div className="-translate-x-1/2 absolute h-[247px] left-[calc(50%-10px)] top-[170px] w-[783px]" data-node-id="1:216">
            <div className="absolute content-stretch flex flex-col gap-[35px] items-start left-0 top-[17px] w-[329px]" data-node-id="1:217">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start leading-[normal] relative shrink-0 text-[#0b1812] w-full" data-node-id="1:218">
                <p className="font-['Manrope:Medium'] font-medium relative shrink-0 text-[40px] w-full" data-node-id="1:219">
                  Need some help?
                </p>
                <p className="font-['Manrope:Light'] font-light relative shrink-0 text-[10px] w-full" data-node-id="1:220">
                  Contact our trusted advisors to solve your enquires.
                </p>
              </div>
              <div className="border-2 border-[#48e733] border-solid content-stretch flex h-[56px] items-center justify-center px-[40px] py-[10px] relative rounded-[67px] shrink-0 w-[249px]" data-node-id="1:221">
                <p className="[word-break:break-word] font-['Manrope:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[#48e733] text-[20px] whitespace-nowrap" data-node-id="1:222">
                  Ask An Advisor
                </p>
              </div>
            </div>
            <div className="absolute h-[62px] left-[660px] top-[69px] w-[123px]" data-node-id="1:223">
              <p className="[word-break:break-word] absolute font-['Manrope:ExtraBold'] font-extrabold leading-[normal] left-[5px] text-[#43cb82] text-[31px] top-0 uppercase whitespace-nowrap" data-node-id="1:224">
                4.8
              </p>
              <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] absolute font-['Manrope:ExtraBold'] font-extrabold leading-[normal] left-0 text-[#163025] text-[24px] top-[45px] whitespace-nowrap" data-node-id="1:225">
                On Google
              </p>
              <div className="absolute h-[27px] left-[55px] top-[9px] w-[41px]" data-node-id="1:226" data-name="Star">
                <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgStar} />
              </div>
            </div>
            <div className="[word-break:break-word] absolute font-['Manrope:ExtraBold'] font-extrabold h-[63px] leading-[normal] left-[448px] top-[184px] w-[226px] whitespace-nowrap" data-node-id="1:227">
              <p className="absolute left-0 text-[#43cb82] text-[31px] top-0 uppercase" data-node-id="1:228">
                4.6
              </p>
              <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] absolute left-[56px] text-[#163025] text-[31px] top-[11px]" data-node-id="1:229">
                TrustScore
              </p>
              <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] absolute left-[30px] text-[#163025] text-[24px] top-[46px]" data-node-id="1:230">
                On Trust Pilot
              </p>
            </div>
            <div className="absolute h-[59px] left-[438px] top-0 w-[183px]" data-node-id="1:231">
              <p className="[word-break:break-word] absolute font-['Manrope:ExtraBold'] font-extrabold leading-[normal] left-[36px] text-[#43cb82] text-[31px] top-0 uppercase whitespace-nowrap" data-node-id="1:232">
                100,000+
              </p>
              <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] absolute font-['Manrope:ExtraBold'] font-extrabold leading-[normal] left-[40px] text-[#163025] text-[24px] top-[42px] whitespace-nowrap" data-node-id="1:233">
                Users
              </p>
              <div className="absolute left-0 size-[31px] top-[7px]" data-node-id="1:234" data-name="People">
                <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgPeople} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute h-[2608.525px] left-[-581.38px] top-[2891.5px] w-[1886.879px]" data-node-id="1:235">
          <div className="absolute inset-[-0.77%_-1.06%_-0.29%_-0.45%]">
            <img alt="" className="block max-w-none size-full" src={imgVector8} />
          </div>
        </div>
        <div className="-translate-x-1/2 absolute h-[867px] left-[calc(50%+0.5px)] top-[2108px] w-[1092px]" data-node-id="1:236">
          <div className="absolute left-[409px] size-[445px] top-0" data-node-id="1:237">
            <div className="absolute inset-[-8.09%_-8.99%_-9.89%_-8.99%]">
              <img alt="" className="block max-w-none size-full" src={imgGroup1} />
            </div>
          </div>
          <div className="absolute h-[816px] left-0 top-[51px] w-[1092px]" data-node-id="1:241">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle1} />
          </div>
          <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[35px] items-start left-[61px] top-[102px] w-[471px]" data-node-id="1:242">
            <p className="font-['Manrope:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[#60927d] text-[20px] uppercase w-full" data-node-id="1:243">
              Application process
            </p>
            <p className="font-['Manrope:Medium'] font-medium leading-[0] relative shrink-0 text-[#163025] text-[0px] w-full" data-node-id="1:244">
              <span className="leading-[normal] text-[40px] text-white">{`How does the `}</span>
              <span className="leading-[normal] text-[#43cb82] text-[40px]">{`DTV `}</span>
              <span className="leading-[normal] text-[40px] text-white">{`application process work for `}</span>
              <span className="leading-[normal] text-[#43cb82] text-[40px]">remote marketers</span>
              <span className="leading-[normal] text-[40px] text-white">?</span>
            </p>
          </div>
          <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[55px] items-start left-[65px] text-white top-[536px] w-[391px]" data-node-id="1:245">
            <div className="font-['Manrope:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[18px] w-[min-content] whitespace-pre-wrap" data-node-id="1:246">
              <p className="leading-[normal] mb-0">{`The DTV is applied for from outside Thailand at a Thai embassy or consulate, and is issued as an e-visa PDF. `}</p>
              <p className="leading-[normal] mb-0">​</p>
              <p className="leading-[normal]">Our legal team reviews your documents against standard requirements before submission.</p>
            </div>
            <p className="font-['Manrope:Light'] font-light leading-[normal] relative shrink-0 w-[350px] text-[14px]" data-node-id="1:247">
              Processing times vary by embassy and visa category; the Issa Compass app shows current estimates for your specific situation.
            </p>
          </div>
          <div className="absolute h-[453px] left-[518px] top-[319px] w-[513px]" data-node-id="1:248">
            <div className="absolute bg-[#44dc8b] border-2 border-[#caf29f] border-solid content-stretch flex h-[319px] items-center justify-center left-[269px] px-[25px] py-[30px] rounded-[25px] top-[131px] w-[244px]" data-node-id="1:249">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Medium'] font-medium leading-[normal] min-w-px relative text-[#163025] text-[18px]" data-node-id="1:250">
                Supporting activity documentation such as enrollment confirmation for an approved Muay Thai course or Thai culinary course, if using an activity-based qualifier
              </p>
            </div>
            <div className="absolute bg-white border-2 border-[#afc9be] border-solid content-stretch flex items-center justify-center left-[269px] px-[25px] py-[30px] rounded-[25px] top-0 w-[244px]" data-node-id="1:251">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Medium'] font-medium leading-[normal] min-w-px relative text-[#163025] text-[18px]" data-node-id="1:252">
                Passport valid for the required period
              </p>
            </div>
            <div className="absolute bg-white border-2 border-[#afc9be] border-solid content-stretch flex items-center justify-center left-0 px-[25px] py-[30px] rounded-[25px] top-[289px] w-[244px]" data-node-id="1:253">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Medium'] font-medium leading-[normal] min-w-px relative text-[#163025] text-[18px]" data-node-id="1:254">
                Proof of remote income or freelance contracts from an overseas source
              </p>
            </div>
            <div className="absolute bg-[#44dc8b] border-2 border-[#caf29f] border-solid content-stretch flex h-[267px] items-center justify-center left-0 px-[25px] py-[30px] rounded-[25px] top-px w-[244px]" data-node-id="1:255">
              <div className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Medium'] font-medium leading-[0] min-w-px relative text-[#163025] text-[18px] whitespace-pre-wrap" data-node-id="1:256">
                <p className="leading-[normal] mb-0">Financial evidence meeting DTV thresholds</p>
                <p className="leading-[normal] mb-0">​</p>
                <p className="leading-[normal] mb-0">{` Issa Compass confirms exact amounts for your case`}</p>
                <p className="leading-[normal]">​</p>
              </div>
            </div>
          </div>
        </div>
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Manrope:Medium'] font-medium leading-[normal] left-[342.5px] text-[40px] text-center text-white top-[6043px] whitespace-nowrap" data-node-id="1:257">
          Share your documents on a secure platform, not endless email chains. Access, manage, and delete your files on your terms. Stay in control of your data.
        </p>
        <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[78px] items-center left-[calc(50%-0.5px)] top-[3108px] w-[710px]" data-node-id="1:258">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[35px] items-center relative shrink-0 text-center w-[468px]" data-node-id="1:259">
            <p className="font-['Manrope:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[#60927d] text-[20px] uppercase w-full" data-node-id="1:260">
              Money-back guarantee
            </p>
            <p className="font-['Manrope:Medium'] font-medium leading-[0] relative shrink-0 text-[#163025] text-[40px] w-full" data-node-id="1:261">
              <span className="leading-[normal]">{`What happens if the visa application is `}</span>
              <span className="leading-[normal] text-[#48e733]">rejected</span>
              <span className="leading-[normal]">?</span>
            </p>
          </div>
          <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[normal] min-w-full relative shrink-0 text-[#163025] text-[18px] text-center w-[min-content]" data-node-id="1:262">
            If Issa Compass files a pre-qualified Full Service visa application for you and it is not approved, Issa refunds its service fee. Government and embassy fees are never refundable. If applicable, course fee refunds follow partner policies. Terms apply., provided you fully comply with their terms and conditions and follow their document guidance. Exclusions apply for applications involving criminal records, false or misrepresented information, or voluntarily withdrawn applications.
          </p>
          <div className="content-stretch flex gap-[35px] items-start justify-center relative shrink-0" data-node-id="1:263">
            <div className="bg-white border-2 border-[#afc9be] border-solid content-stretch flex items-center justify-center px-[60px] py-[16px] relative rounded-[120px] shrink-0 w-[349px]" data-node-id="1:264">
              <p className="[word-break:break-word] font-['Manrope:Bold'] font-bold leading-[normal] relative shrink-0 text-[#163025] text-[14px] w-[243px]" data-node-id="1:265">
                Refund covers the service fee if a pre-qualified application is rejected
              </p>
            </div>
            <div className="bg-white border-2 border-[#afc9be] border-solid content-stretch flex items-center justify-center px-[60px] py-[16px] relative rounded-[120px] shrink-0 w-[292px]" data-node-id="1:266">
              <p className="[word-break:break-word] font-['Manrope:Bold'] font-bold leading-[normal] relative shrink-0 text-[#163025] text-[14px] w-[179px]" data-node-id="1:267">
                Guarantee applies only to pre-qualified submissions
              </p>
            </div>
          </div>
        </div>
        <div className="absolute content-stretch flex flex-col gap-[154px] items-end left-[11px] top-[3879px] w-[1092.31px]" data-node-id="1:268">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[55px] items-start relative shrink-0 text-[#163025] w-[623px]" data-node-id="1:269">
            <p className="font-['Manrope:Medium'] font-medium leading-[0] min-w-full relative shrink-0 text-[0px] w-[min-content]" data-node-id="1:270">
              <span className="leading-[normal] text-[40px]">{`Is going `}</span>
              <span className="leading-[normal] text-[#48e733] text-[40px]">visa-free</span>
              <span className="leading-[normal] text-[40px]">{` to Thailand good enough for a digital marketer who stays `}</span>
              <span className="leading-[normal] text-[#48e733] text-[40px]">long-term</span>
              <span className="leading-[normal] text-[40px]">?</span>
            </p>
            <p className="font-['Manrope:Regular'] font-normal leading-[normal] relative shrink-0 text-[18px] w-[604px]" data-node-id="1:271">
              Visa-exempt entries are permitted for many nationalities, but immigration officers can and do question frequent entries. Travelers have been turned away at the border due to repeated visa-free entries. A DTV provides certainty instead of uncertainty. While you might be fine without a visa, applying for one removes the risk of being questioned at the gate and protects your work plans.
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[29px] items-center relative shrink-0 w-full" data-node-id="1:272">
            <div className="content-stretch flex gap-[29px] items-center relative shrink-0 w-full" data-node-id="1:273">
              <div className="bg-white border-2 border-[#afc9be] border-solid content-stretch flex items-center justify-center px-[60px] py-[16px] relative rounded-[120px] shrink-0 w-[498px]" data-node-id="1:274">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold'] font-bold leading-[normal] min-w-px relative text-[#163025] text-[14px]" data-node-id="1:275">
                  Visa-free stays are typically 30 to 60 days per entry depending on nationality, with limited extensions
                </p>
              </div>
              <div className="h-[74px] relative shrink-0 w-[126.31px]" data-node-id="1:276">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup3} />
              </div>
              <div className="bg-white border-2 border-[#afc9be] border-solid content-stretch flex h-[74px] items-center justify-center px-[60px] py-[16px] relative rounded-[120px] shrink-0 w-[410px]" data-node-id="1:279">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold'] font-bold leading-[normal] min-w-px relative text-[#163025] text-[14px]" data-node-id="1:280">
                  Back-to-back visa-free entries have drawn scrutiny from Thai border officers
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[29px] items-center relative shrink-0" data-node-id="1:281">
              <div className="h-[74px] relative shrink-0 w-[126.31px]" data-node-id="1:282">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup4} />
              </div>
              <div className="bg-white border-2 border-[#afc9be] border-solid content-stretch flex h-[74px] items-center justify-center px-[60px] py-[16px] relative rounded-[120px] shrink-0 w-[490px]" data-node-id="1:285">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:Bold'] font-bold leading-[normal] min-w-px relative text-[#163025] text-[14px]" data-node-id="1:286">{`The DTV's five-year multiple-entry validity is built for people who plan to stay, not visit`}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="-translate-x-1/2 absolute h-[687px] left-[calc(50%+0.5px)] top-[4799px] w-[1092px]" data-node-id="1:287">
          <div className="absolute backdrop-blur-[3.15px] bg-gradient-to-b border border-[#caf29f] border-solid from-[rgba(219,251,224,0.51)] h-[567px] left-0 rounded-[70px] to-[147.27%] to-[rgba(172,227,198,0.51)] top-0 w-[1092px]" data-node-id="1:288" />
          <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[27px] items-start left-[65px] top-[58px] w-[631px]" data-node-id="1:289">
            <p className="font-['Manrope:ExtraBold'] font-extrabold leading-[normal] min-w-full relative shrink-0 text-[#60927d] text-[20px] uppercase w-[min-content]" data-node-id="1:290">
              What happens next
            </p>
            <p className="font-['Manrope:Medium'] font-medium leading-[0] relative shrink-0 text-[#163025] text-[40px] w-[654px]" data-node-id="1:291">
              <span className="leading-[normal]">{`How Issa Compass gets `}</span>
              <span className="leading-[normal] text-[#48e733]">you</span>
              <span className="leading-[normal]">{` there.`}</span>
            </p>
          </div>
          <div className="absolute h-0 left-[32px] top-[627px] w-[1028px]" data-node-id="1:292">
            <div className="absolute inset-[-5px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgLine1} />
            </div>
          </div>
          <div className="absolute h-[275px] left-[152px] top-[412px] w-[120px]" data-node-id="1:293">
            <div className="absolute inset-[0_-8.08%_-3.53%_-8.08%]">
              <img alt="" className="block max-w-none size-full" src={imgGroup5} />
            </div>
          </div>
          <div className="absolute h-[224px] left-[493px] top-[463px] w-[120px]" data-node-id="1:299">
            <div className="absolute inset-[0_-8.08%_-4.33%_-8.08%]">
              <img alt="" className="block max-w-none size-full" src={imgGroup6} />
            </div>
          </div>
          <div className="absolute h-[278px] left-[834px] top-[409px] w-[120px]" data-node-id="1:305">
            <div className="absolute inset-[0_-8.08%_-3.49%_-8.08%]">
              <img alt="" className="block max-w-none size-full" src={imgGroup7} />
            </div>
          </div>
          <div className="[word-break:break-word] absolute bg-white border-2 border-[#afc9be] border-solid content-stretch flex flex-col gap-[18px] items-center leading-[normal] left-[62px] p-[25px] rounded-[26px] top-[219px] w-[300px]" data-node-id="1:311">
            <div className="content-stretch flex flex-col gap-[18px] items-start relative shrink-0 w-full" data-node-id="1:312">
              <p className="font-['Manrope:ExtraBold'] font-extrabold relative shrink-0 text-[#43cb82] text-[20px] uppercase w-full" data-node-id="1:313">
                Step 1
              </p>
              <p className="font-['Manrope:SemiBold'] font-semibold relative shrink-0 text-[#163025] text-[24px] w-full" data-node-id="1:314">
                Tell us about yourself
              </p>
            </div>
            <p className="font-['Manrope:Regular'] font-normal relative shrink-0 text-[#163025] text-[18px] w-full" data-node-id="1:315">
              We confirm this visa fits your situation.
            </p>
          </div>
          <div className="absolute bg-white border-2 border-[#afc9be] border-solid content-stretch flex flex-col gap-[18px] items-center left-[396px] p-[25px] rounded-[26px] top-[233px] w-[300px]" data-node-id="1:316">
            <div className="content-stretch flex flex-col gap-[18px] items-start relative shrink-0 w-full" data-node-id="1:317">
              <p className="[word-break:break-word] font-['Manrope:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[#43cb82] text-[20px] uppercase w-full" data-node-id="1:318">
                Step 2
              </p>
              <li className="ms-[calc(var(--list-marker-font-size,0)*1.5*0)]">
                <span className="leading-[normal] text-[24px]">Prepare your documents</span>
              </li>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[normal] relative shrink-0 text-[#163025] text-[18px] w-full" data-node-id="1:320">
              Get a personalised checklist, with every document checked.
            </p>
          </div>
          <div className="absolute bg-white border-2 border-[#afc9be] border-solid content-stretch flex flex-col gap-[18px] items-center left-[730px] p-[25px] rounded-[26px] top-[184px] w-[300px]" data-node-id="1:321">
            <div className="content-stretch flex flex-col gap-[18px] items-start relative shrink-0 w-full" data-node-id="1:322">
              <p className="[word-break:break-word] font-['Manrope:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[#43cb82] text-[20px] uppercase w-full" data-node-id="1:323">
                Step 3
              </p>
              <li className="ms-[calc(var(--list-marker-font-size,0)*1.5*0)]">
                <span className="leading-[normal] text-[24px]">Apply with confidence</span>
              </li>
            </div>
            <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[normal] relative shrink-0 text-[#163025] text-[18px] w-full" data-node-id="1:325">
              Use the DIY plan, or let our team handle it.
            </p>
          </div>
        </div>
        <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[45px] items-end left-[calc(50%+7.5px)] top-[6196px] w-[520px]" data-node-id="1:326">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-center leading-[normal] relative shrink-0 text-[#163025] w-full" data-node-id="1:327">
            <p className="font-['Manrope:ExtraBold'] font-extrabold relative shrink-0 text-[40px] text-center w-full" data-node-id="1:328">
              Apply with confidence.
            </p>
            <p className="font-['Manrope:Regular'] font-normal relative shrink-0 text-[18px] w-full" data-node-id="1:329">
              With Issa Compass, have peace of mind with every application.
            </p>
          </div>
          <div className="content-stretch flex gap-[18px] items-center relative shrink-0 w-full" data-node-id="1:330">
            <div className="border-0 border-[#88ad9d] border-solid content-stretch flex h-[56px] items-center justify-center px-[40px] py-[10px] relative rounded-[67px] shrink-0" data-node-id="1:331" style={{ backgroundImage: "linear-gradient(96.1583775306886deg, rgb(72, 231, 51) 3.8009%, rgb(72, 231, 51) 55.762%, rgb(75, 217, 172) 98.815%)" }}>
              <p className="[word-break:break-word] font-['Manrope:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[20px] text-white whitespace-nowrap" data-node-id="1:332">
                Start Application
              </p>
            </div>
            <div className="border-2 border-[#48e733] border-solid content-stretch flex h-[56px] items-center justify-center px-[40px] py-[10px] relative rounded-[67px] shrink-0 w-[251px]" data-node-id="1:333">
              <p className="[word-break:break-word] font-['Manrope:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[#48e733] text-[20px] whitespace-nowrap" data-node-id="1:334">
                Ask An Advisor
              </p>
            </div>
          </div>
        </div>
        <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[29px] items-start left-[calc(50%+7px)] top-[6560px] w-[829px]" data-node-id="1:335">
          <p className="[word-break:break-word] font-['Manrope:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[#60927d] text-[20px] uppercase w-full" data-node-id="1:336">
            Frequently Asked Questions
          </p>
          <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-full" data-node-id="1:337">
            <div className="content-stretch cursor-pointer flex flex-col gap-[35px] items-start relative shrink-0 w-[809px]" data-node-id="1:338">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <button
                    key={faq.question}
                    className="bg-white border border-[#afc9be] border-solid content-stretch flex flex-col gap-[25px] items-start px-[25px] py-[15px] relative rounded-[12px] shrink-0 w-full overflow-hidden transition-all duration-100"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                  >
                    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Manrope:ExtraBold'] font-extrabold leading-[normal] min-w-px relative text-[#1b263b] text-[20px] text-left">
                        {faq.question}
                      </p>
                      <div className="relative shrink-0 size-[20px]">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={isOpen ? imgMinus : imgPlus} />
                      </div>
                    </div>
                    {isOpen && (
                      <p className="[word-break:break-word] font-['Manrope:Regular'] font-normal leading-[normal] relative shrink-0 text-[#1b263b] text-[18px] text-left w-full">
                        {faq.answer}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        <div className="absolute flex h-[470px] items-center justify-center left-[136px] top-[5587px] w-[914px]" data-node-id="1:346">
          <div className="flex-none rotate-180">
            <div className="h-[470px] relative w-[914px]">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle6} />
            </div>
          </div>
        </div>
        <div className="-translate-x-1/2 absolute left-[calc(50%-585px)] size-[445px] top-[6043px]" data-node-id="1:347">
          <div className="absolute inset-[-8.09%_-8.99%_-9.89%_-8.99%]">
            <img alt="" className="block max-w-none size-full" src={imgGroup8} />
          </div>
        </div>
        <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[35px] items-start left-[329px] text-center top-[5642px] w-[471px]" data-node-id="1:351">
          <p className="font-['Manrope:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[#60927d] text-[20px] uppercase w-full" data-node-id="1:352">
            WE VALUE YOUR SECURITY
          </p>
          <p className="font-['Manrope:Medium'] font-medium leading-[0] relative shrink-0 text-[40px] text-white w-full" data-node-id="1:353">
            <span className="leading-[normal]">The</span>
            <span className="leading-[normal] text-[#48e733]">{` secure way `}</span>
            <span className="leading-[normal]">to apply for a visa.</span>
          </p>
        </div>
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Manrope:Regular'] font-normal leading-[normal] left-[558px] text-[18px] text-center text-white top-[5844px] w-[692px]" data-node-id="1:354">
          Share your documents on a secure platform, not endless email chains. Access, manage, and delete your files on your terms. Stay in control of your data.
        </p>
        <div className="absolute contents left-[137px] top-[5587px]" data-node-id="1:355" data-name="Mask group">
          <div className="-translate-x-1/2 absolute h-[995.737px] left-[calc(50%+35.05px)] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[19.013px_744.866px] mask-size-[914px_470px] top-[4842.13px] w-[949.128px]" data-node-id="1:357" style={{ maskImage: `url("${imgGroup9}")` }}>
            <div className="absolute inset-[-3.62%_-4.21%_-4.42%_-4.21%]">
              <img alt="" className="block max-w-none size-full" src={imgGroup10} />
            </div>
          </div>
          <div className="absolute border-2 border-[#48e733] border-solid content-stretch flex h-[58.75px] items-center justify-center left-[457px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-320px_-365px] mask-size-[914px_470px] px-[40px] py-[10px] rounded-[67px] top-[5952px] w-[251px]" data-node-id="1:361" style={{ maskImage: `url("${imgGroup9}")` }}>
            <p className="[word-break:break-word] font-['Manrope:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[#48e733] text-[20px] whitespace-nowrap" data-node-id="1:362">
              Security Details
            </p>
          </div>
        </div>
      </div>
      <div className="absolute h-[8110px] inset-0 pointer-events-none" data-node-id="1:363">
        <div className="bg-white border-[#afc9be] border-b border-solid content-stretch flex flex-col h-[81px] items-center justify-end pointer-events-auto px-[10px] py-[17px] sticky top-0" data-name="nav">
          <div className="content-stretch flex gap-[63px] items-end justify-center relative shrink-0 w-full" data-node-id="1:364" data-name="navbar">
            <div className="h-[24px] relative shrink-0 w-[132px]" data-node-id="1:365" data-name="Screenshot 2026-12-05 093251 1">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-full left-[-3.84%] max-w-none top-[-4.17%] w-[106.92%]" src={imgScreenshot202612050932511} />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex font-['Manrope:Light'] font-light gap-[38px] h-[21px] items-center leading-[normal] relative shrink-0 text-[#0b1812] text-[10px] w-[471px] whitespace-nowrap" data-node-id="1:366">
              <p style={{ fontFamily: "Manrope", fontSize: "14px" }} className="relative shrink-0" data-node-id="1:367">
                Explore Visas
              </p>
              <p className="relative shrink-0 text-[14px]" data-node-id="1:368">
                Insights
              </p>
              <p className="relative shrink-0 text-[14px]" data-node-id="1:369">
                Partners
              </p>
              <p className="relative shrink-0 text-[14px]" data-node-id="1:370">
                About
              </p>
              <p className="relative shrink-0 text-[14px]" data-node-id="1:371">
                Contact
              </p>
            </div>
            <div className="content-stretch flex gap-[18px] items-center relative shrink-0" data-node-id="1:372">
              <Component1 className="bg-[#eef7f0] content-stretch cursor-pointer flex gap-[2px] h-[31px] items-center justify-center px-[10px] relative rounded-[89px] shrink-0 w-[104px]" />
              <div className="bg-[#48e733] content-stretch flex flex-col h-[31px] items-center justify-center px-[40px] py-[8px] relative rounded-[89px] shrink-0 w-[116px]" data-node-id="1:374">
                <div className="content-stretch flex gap-[5px] items-center justify-center relative shrink-0 w-[59px]" data-node-id="1:375">
                  <p className="[word-break:break-word] font-['Manrope:Bold'] font-bold leading-[normal] relative shrink-0 text-white whitespace-nowrap text-[14px]" data-node-id="1:376">
                    Log in
                  </p>
                  <div className="h-[5.125px] relative shrink-0 w-[9.75px]" data-node-id="1:377">
                    <div className="absolute inset-[-64.97%_-10.26%_-89.14%_-10.26%]">
                      <img alt="" className="block max-w-none size-full" src={imgVector1} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#0b1812] bottom-0 h-[413px] left-0 right-0" data-node-id="1:378">
        <div className="-translate-x-1/2 [word-break:break-word] absolute content-stretch flex gap-[111px] items-start left-[calc(50%-0.5px)] top-[55px]" data-node-id="1:379">
          <div className="content-stretch flex flex-col gap-[8px] items-start leading-[normal] relative shrink-0 text-white w-[374px]" data-node-id="1:380">
            <p className="font-['Manrope:ExtraBold'] font-extrabold min-w-full relative shrink-0 text-[40px] w-[min-content]" data-node-id="1:381">
              The Future of Visas
            </p>
            <p className="font-['Manrope:Regular'] font-normal relative shrink-0 text-[18px] w-[351px]" data-node-id="1:382">
              Eligibility checks, document review, and real-time timelines, all in one platform.
            </p>
          </div>
          <div className="content-stretch flex gap-[54px] items-center relative shrink-0" data-node-id="1:383">
            <div className="content-stretch flex flex-col gap-[10px] h-[239px] items-start relative shrink-0 w-[105px]" data-node-id="1:384">
              <p className="font-['Manrope:ExtraBold'] font-extrabold leading-[normal] min-w-full relative shrink-0 text-[#60927d] text-[20px] uppercase w-[min-content]" data-node-id="1:385">
                platform
              </p>
              <div className="font-['Manrope:Light'] font-light leading-[0] relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="1:386">
                <p className="leading-[2] mb-0 text-[11px]">Find my visa</p>
                <p className="leading-[2] mb-0 text-[11px]">Visas</p>
                <p className="leading-[2] mb-0 text-[11px]">DTV Packages</p>
                <p className="leading-[2] mb-0 text-[11px]">ED Plus visa</p>
                <p className="leading-[2] mb-0 text-[11px]">90-Day Report</p>
                <p className="leading-[2] text-[11px]">Privilege Pass</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[10px] h-[239px] items-start relative shrink-0 w-[67px]" data-node-id="1:387">
              <p className="font-['Manrope:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[#60927d] text-[20px] uppercase w-full" data-node-id="1:388">
                Learn
              </p>
              <div className="font-['Manrope:Light'] font-light leading-[0] relative shrink-0 text-[10px] text-white w-full" data-node-id="1:389">
                <p className="leading-[2] mb-0 text-[11px]">Insights</p>
                <p className="leading-[2] mb-0 text-[11px]">About</p>
                <p className="leading-[2] mb-0 text-[11px]">Careers</p>
                <p className="leading-[2] mb-0 text-[11px]">Internship</p>
                <p className="leading-[2] mb-0 text-[11px]">Legitimacy</p>
                <p className="leading-[2] mb-0 text-[11px]">Reviews</p>
                <p className="leading-[2] mb-0 text-[11px]">FAQ</p>
                <p className="leading-[2] mb-0 text-[11px]">Our Tech</p>
                <p className="leading-[2] text-[11px]">Applicant MCP</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[10px] h-[239px] items-start relative shrink-0 w-[75px]" data-node-id="1:390">
              <p className="font-['Manrope:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[#60927d] text-[20px] uppercase w-full" data-node-id="1:391">
                legal
              </p>
              <div className="font-['Manrope:Light'] font-light leading-[0] relative shrink-0 text-[10px] text-white w-full" data-node-id="1:392">
                <p className="leading-[2] mb-0 text-[11px]">Terms</p>
                <p className="leading-[2] mb-0 text-[11px]">Privacy</p>
                <p className="leading-[2] mb-0 text-[11px]">Cookie Settings</p>
                <p className="leading-[2] mb-0 text-[11px]">Candidates</p>
                <p className="leading-[2] text-[11px]">Security</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[10px] h-[239px] items-center relative shrink-0 w-[103px]" data-node-id="1:393">
              <p className="font-['Manrope:ExtraBold'] font-extrabold leading-[normal] relative shrink-0 text-[#60927d] text-[20px] uppercase w-full" data-node-id="1:394">
                contact
              </p>
              <div className="font-['Manrope:Light'] font-light leading-[0] relative shrink-0 text-[10px] text-white w-full" data-node-id="1:395">
                <p className="leading-[2] mb-0">Book a consultation</p>
                <p className="leading-[2] mb-0">WhatsApp</p>
                <p className="leading-[2]">Line</p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute h-0 left-[10px] right-[10px] top-[304px]" data-node-id="1:396">
          <div className="absolute inset-[-1px_0_0_0]">
            <img alt="" className="block max-w-none size-full mt-[22px] mb-[22px]" src={imgLine3} />
          </div>
        </div>
        <div className="-translate-x-1/2 absolute content-start flex flex-wrap gap-[0px_7px] h-[23px] items-start left-[calc(50%+439.5px)] top-[335px] w-[117px]" data-node-id="1:397">
          <div className="relative shrink-0 size-[24px]" data-node-id="1:398" data-name="WhatsApp">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgWhatsApp} />
          </div>
          <div className="relative shrink-0 size-[24px]" data-node-id="1:399" data-name="Instagram">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgInstagram} />
          </div>
          <div className="relative shrink-0 size-[24px]" data-node-id="1:400" data-name="TikTok">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgTikTok} />
          </div>
          <div className="relative shrink-0 size-[24px]" data-node-id="1:401" data-name="LinkedIn">
            <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgLinkedIn} />
          </div>
        </div>
      </div>
    </div>
  );
}
