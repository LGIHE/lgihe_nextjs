'use client';

import { useState } from 'react';
import PageTemplate from "@/components/PageTemplate";

type YearFees = {
  tuition: string;
  functional: string;
  total: string;
};

interface ProgrammeFees {
  name: string;
  abbreviation: string;
  years: (YearFees | null)[];
}

interface FunctionalFeeItem {
  label: string;
  amount: string;
  note?: string;
}

interface FunctionalFeeBreakdown {
  programmes: string;
  items: FunctionalFeeItem[];
  total: string;
}

interface GraduationFees {
  level: string;
  items: { label: string; amount: string }[];
  total: string;
}

const feesByCategory: Record<string, ProgrammeFees[]> = {
  certificate: [
    {
      name: "Certificate in Early Childhood Care and Education",
      abbreviation: "CEC",
      years: [
        { tuition: "900,000", functional: "615,000", total: "1,515,000" },
        { tuition: "900,000", functional: "565,000", total: "1,465,000" },
        null,
      ],
    },
    {
      name: "Certificate in Childcare",
      abbreviation: "CC",
      years: [
        { tuition: "900,000", functional: "615,000", total: "1,515,000" },
        null,
        null,
      ],
    },
  ],
  diploma: [
    {
      name: "Diploma in Education, Primary",
      abbreviation: "DEP",
      years: [
        { tuition: "900,000", functional: "340,000", total: "1,240,000" },
        { tuition: "900,000", functional: "290,000", total: "1,190,000" },
        null,
      ],
    },
    {
      name: "Diploma in Education, Pre-Primary",
      abbreviation: "DEPP",
      years: [
        { tuition: "1,140,000", functional: "340,000", total: "1,480,000" },
        { tuition: "1,140,000", functional: "290,000", total: "1,430,000" },
        null,
      ],
    },
  ],
  undergraduate: [
    {
      name: "Bachelor of Education, Primary",
      abbreviation: "BEP",
      years: [
        { tuition: "1,620,000", functional: "380,000", total: "2,000,000" },
        { tuition: "1,620,000", functional: "330,000", total: "1,950,000" },
        null,
      ],
    },
    {
      name: "Bachelor of Pre-Primary Education",
      abbreviation: "BPE",
      years: [
        { tuition: "1,620,000", functional: "380,000", total: "2,000,000" },
        { tuition: "1,620,000", functional: "330,000", total: "1,950,000" },
        null,
      ],
    },
    {
      name: "Bachelor of Arts with Education – Secondary Education",
      abbreviation: "BAED",
      years: [
        { tuition: "1,620,000", functional: "380,000", total: "2,000,000" },
        { tuition: "1,620,000", functional: "330,000", total: "1,950,000" },
        { tuition: "1,620,000", functional: "330,000", total: "1,950,000" },
      ],
    },
  ],
  postgraduate: [
    {
      name: "Post Graduate Diploma in Educational Leadership and Management",
      abbreviation: "PELM",
      years: [
        { tuition: "2,800,000", functional: "480,000", total: "3,280,000" },
        null,
        null,
      ],
    },
    {
      name: "Post Graduate Diploma in Education – Primary",
      abbreviation: "PDEP",
      years: [
        { tuition: "2,800,000", functional: "580,000", total: "3,380,000" },
        null,
        null,
      ],
    },
    {
      name: "Masters in Education",
      abbreviation: "MED / MCS / MELM",
      years: [
        { tuition: "3,000,000", functional: "480,000", total: "3,480,000" },
        { tuition: "3,400,000", functional: "1,380,000", total: "4,780,000" },
        null,
      ],
    },
  ],
};

const functionalBreakdowns: FunctionalFeeBreakdown[] = [
  {
    programmes: "Certificate in Childcare (CC) & Certificate in Early Childhood Education (CEC)",
    items: [
      { label: "Application", amount: "30,000", note: "Payable once and for all" },
      { label: "Registration", amount: "30,000", note: "Payable once every year" },
      { label: "Identity Card", amount: "20,000" },
      { label: "Guild Fee", amount: "20,000", note: "Payable once every year" },
      { label: "Medical Fee", amount: "50,000", note: "Payable once every year" },
      { label: "Library and Chaplaincy Fee", amount: "40,000", note: "Payable once every year" },
      { label: "Learning Materials", amount: "40,000", note: "Payable every session" },
      { label: "Internal and External Material Display", amount: "205,000" },
      { label: "School Practice", amount: "50,000" },
      { label: "Examinations", amount: "30,000" },
    ],
    total: "615,000",
  },
  {
    programmes: "Diploma in Education Primary (DEP) & Diploma in Education, Pre-Primary (DEPP)",
    items: [
      { label: "Application Fee", amount: "30,000", note: "Payable once" },
      { label: "Registration Fee", amount: "30,000", note: "Payable once every year" },
      { label: "Identity Card", amount: "20,000", note: "Payable once" },
      { label: "Guild Fee", amount: "20,000", note: "Payable once every year" },
      { label: "NCHE Fee", amount: "20,000", note: "Payable once every year" },
      { label: "Research Fees", amount: "50,000", note: "Payable once every year" },
      { label: "School Practice", amount: "50,000", note: "Payable once every year" },
      { label: "Learning Materials", amount: "20,000", note: "Payable every session" },
      { label: "Examination Fee", amount: "30,000", note: "Payable once every year" },
      { label: "Library and Chaplaincy Fee", amount: "40,000", note: "Payable once every year" },
      { label: "Medical Fee", amount: "30,000", note: "Payable once every year" },
    ],
    total: "340,000",
  },
  {
    programmes: "All Bachelor Programmes (BEP, BPE, BAED)",
    items: [
      { label: "Application Fee", amount: "30,000", note: "Payable once" },
      { label: "Registration Fee", amount: "50,000", note: "Payable once every year" },
      { label: "Identity Card", amount: "20,000", note: "Payable once" },
      { label: "Guild Fee", amount: "20,000", note: "Payable once every year" },
      { label: "NCHE Fee", amount: "20,000", note: "Payable once every year" },
      { label: "Research Fees", amount: "60,000", note: "Payable once every year" },
      { label: "School Practice", amount: "60,000", note: "Payable once every year" },
      { label: "Learning Materials", amount: "20,000", note: "Payable every session" },
      { label: "Examination Fee", amount: "30,000", note: "Payable once every year" },
      { label: "Library and Chaplaincy Fee", amount: "40,000", note: "Payable once every year" },
      { label: "Medical Fee", amount: "30,000", note: "Payable once every year" },
    ],
    total: "380,000",
  },
  {
    programmes: "Post Graduate Diploma in Education – Primary (PDEP)",
    items: [
      { label: "Application Fee", amount: "50,000", note: "Payable once" },
      { label: "Registration Fee", amount: "50,000", note: "Payable once every year" },
      { label: "Identity Card", amount: "20,000", note: "Payable once" },
      { label: "Guild Fee", amount: "20,000", note: "Payable once every year" },
      { label: "NCHE Fee", amount: "20,000", note: "Payable once every year" },
      { label: "School Practice", amount: "100,000", note: "Payable once every year" },
      { label: "Learning Materials", amount: "100,000", note: "Payable every semester" },
      { label: "Examination Fee", amount: "100,000", note: "Payable once every year" },
      { label: "Library and Chaplaincy Fee", amount: "70,000", note: "Payable once every year" },
      { label: "Medical Fee", amount: "50,000", note: "Payable once every year" },
    ],
    total: "580,000",
  },
  {
    programmes: "Post Graduate Diploma in Educational Leadership & Management (PELM)",
    items: [
      { label: "Application Fee", amount: "50,000", note: "Payable once" },
      { label: "Registration Fee", amount: "50,000", note: "Payable once every year" },
      { label: "Identity Card", amount: "20,000", note: "Payable once" },
      { label: "Guild Fee", amount: "20,000", note: "Payable once every year" },
      { label: "NCHE Fee", amount: "20,000", note: "Payable once every year" },
      { label: "Learning Materials", amount: "100,000", note: "Payable every semester" },
      { label: "Examination Fee", amount: "100,000", note: "Payable once every year" },
      { label: "Library and Chaplaincy Fee", amount: "70,000", note: "Payable once every year" },
      { label: "Medical Fee", amount: "50,000", note: "Payable once every year" },
    ],
    total: "480,000",
  },
  {
    programmes: "Masters in Education (MED, MCS, MELM)",
    items: [
      { label: "Application Fee", amount: "50,000", note: "Payable once" },
      { label: "Registration Fee", amount: "50,000", note: "Payable once every year" },
      { label: "Identity Card", amount: "20,000", note: "Payable once" },
      { label: "Guild Fee", amount: "20,000", note: "Payable once every year" },
      { label: "NCHE Fee", amount: "20,000", note: "Payable once every year" },
      { label: "Learning Materials", amount: "100,000", note: "Payable every semester" },
      { label: "Examination Fee", amount: "100,000", note: "Payable once every year" },
      { label: "Library and Chaplaincy Fee", amount: "70,000", note: "Payable once every year" },
      { label: "Medical Fee", amount: "50,000", note: "Payable once every year" },
      { label: "Research Supervision Fee", amount: "970,000", note: "Payable in the Second Year only" },
    ],
    total: "1,450,000",
  },
];

const graduationFees: GraduationFees[] = [
  {
    level: "Certificate Programmes",
    items: [
      { label: "Convocation Fee", amount: "140,000" },
      { label: "Transcript and Certificate", amount: "100,000" },
      { label: "Graduands Booklet", amount: "20,000" },
      { label: "Graduation Gown", amount: "70,000" },
      { label: "Graduation Tag", amount: "10,000" },
    ],
    total: "340,000",
  },
  {
    level: "Diploma Programmes",
    items: [
      { label: "Convocation Fee", amount: "140,000" },
      { label: "Transcript and Certificate", amount: "100,000" },
      { label: "Graduands Booklet", amount: "20,000" },
      { label: "Graduation Gown", amount: "80,000" },
      { label: "Graduation Tag", amount: "10,000" },
    ],
    total: "350,000",
  },
  {
    level: "Under-Graduate Degree Programmes",
    items: [
      { label: "Convocation Fee", amount: "140,000" },
      { label: "Transcript and Certificate", amount: "100,000" },
      { label: "Graduands Booklet", amount: "20,000" },
      { label: "Graduation Gown", amount: "100,000" },
      { label: "Graduation Tag", amount: "10,000" },
    ],
    total: "370,000",
  },
  {
    level: "Post Graduate Programmes",
    items: [
      { label: "Convocation Fee", amount: "200,000" },
      { label: "Transcript and Certificate", amount: "150,000" },
      { label: "Graduands Booklet", amount: "20,000" },
      { label: "Graduation Gown", amount: "150,000" },
      { label: "Graduation Tag", amount: "10,000" },
    ],
    total: "530,000",
  },
];

const categories = [
  { id: 'certificate', label: 'Certificate' },
  { id: 'diploma', label: 'Diploma' },
  { id: 'undergraduate', label: 'Undergraduate' },
  { id: 'postgraduate', label: 'Postgraduate' },
];

type Tab = 'fees' | 'functional' | 'graduation';

export default function FeesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('certificate');
  const [activeTab, setActiveTab] = useState<Tab>('fees');

  const currentProgrammes = feesByCategory[selectedCategory];

  // Determine how many year columns are needed for the current category
  const maxYears = Math.max(...currentProgrammes.map(p => p.years.filter(Boolean).length));

  return (
    <PageTemplate
      title="Tuition & Fees"
      subtitle="Academic Year 2025/2026"
    >
      <div className="max-w-6xl mx-auto">
        <p className="text-lg text-gray-700 mb-8">
          LGIHE is committed to making quality education accessible. Below are the tuition and
          functional fees for the 2025/2026 academic year. All fees are in Uganda Shillings (UGX)
          and are subject to review by the institution.
        </p>

        {/* Top-level tabs */}
        <div className="flex flex-wrap gap-1 mb-8 border-b border-gray-200">
          {(
            [
              { id: 'fees' as Tab, label: 'Programme Fees' },
              { id: 'functional' as Tab, label: 'Functional Fees Breakdown' },
              { id: 'graduation' as Tab, label: 'Graduation & Convocation Fees' },
            ] as { id: Tab; label: string }[]
          ).map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 font-semibold transition-colors border-b-2 ${
                activeTab === tab.id
                  ? 'border-[#3d4d6f] text-[#3d4d6f]'
                  : 'border-transparent text-gray-500 hover:text-[#3d4d6f]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── PROGRAMME FEES TAB ── */}
        {activeTab === 'fees' && (
          <>
            {/* Category selector */}
            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-[#3d4d6f] text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="bg-blue-50 border-l-4 border-[#3d4d6f] p-4 mb-6 text-sm text-gray-700">
              <strong>Note:</strong> Fees are shown per year of study. &ldquo;NA&rdquo; means the programme does
              not run in that year. Functional fees may vary between Year I and subsequent years.
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-[#3d4d6f] text-white">
                    <tr>
                      <th className="px-5 py-4 text-left font-semibold w-1/3">Programme</th>
                      <th className="px-4 py-4 text-center font-semibold" colSpan={3}>Year I</th>
                      {maxYears >= 2 && (
                        <th className="px-4 py-4 text-center font-semibold" colSpan={3}>Year II</th>
                      )}
                      {maxYears >= 3 && (
                        <th className="px-4 py-4 text-center font-semibold" colSpan={3}>Year III</th>
                      )}
                    </tr>
                    <tr className="bg-[#2f3d57] text-white/80 text-xs">
                      <th className="px-5 py-2 text-left"></th>
                      <th className="px-3 py-2 text-right">Tuition</th>
                      <th className="px-3 py-2 text-right">Functional</th>
                      <th className="px-3 py-2 text-right font-bold">Total</th>
                      {maxYears >= 2 && (
                        <>
                          <th className="px-3 py-2 text-right">Tuition</th>
                          <th className="px-3 py-2 text-right">Functional</th>
                          <th className="px-3 py-2 text-right font-bold">Total</th>
                        </>
                      )}
                      {maxYears >= 3 && (
                        <>
                          <th className="px-3 py-2 text-right">Tuition</th>
                          <th className="px-3 py-2 text-right">Functional</th>
                          <th className="px-3 py-2 text-right font-bold">Total</th>
                        </>
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {currentProgrammes.map((prog, i) => (
                      <tr key={i} className="hover:bg-gray-50 transition-colors">
                        <td className="px-5 py-4">
                          <div className="font-medium text-gray-900">{prog.name}</div>
                          <div className="text-xs text-gray-400 mt-0.5">{prog.abbreviation}</div>
                        </td>
                        {[0, 1, 2].slice(0, maxYears).map(yi => {
                          const y = prog.years[yi];
                          return y ? (
                            <>
                              <td key={`${i}-${yi}-t`} className="px-3 py-4 text-right text-gray-600">
                                {y.tuition}
                              </td>
                              <td key={`${i}-${yi}-f`} className="px-3 py-4 text-right text-gray-600">
                                {y.functional}
                              </td>
                              <td key={`${i}-${yi}-total`} className="px-3 py-4 text-right font-semibold text-[#3d4d6f]">
                                {y.total}
                              </td>
                            </>
                          ) : (
                            <>
                              <td key={`${i}-${yi}-t`} className="px-3 py-4 text-right text-gray-300 text-xs">NA</td>
                              <td key={`${i}-${yi}-f`} className="px-3 py-4 text-right text-gray-300 text-xs">NA</td>
                              <td key={`${i}-${yi}-total`} className="px-3 py-4 text-right text-gray-300 text-xs">NA</td>
                            </>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Payment Information */}
            <div className="bg-gray-50 p-6 rounded-lg mb-8">
              <h3 className="text-lg font-bold text-[#3d4d6f] mb-4">Payment Information</h3>
              <div className="space-y-3 text-gray-700 text-sm">
                <p className="font-semibold">Bank Details</p>
                <div className="bg-white p-4 rounded border border-gray-200">
                  <p>Bank: Bank Of Africa</p>
                  <p>Account Name: Luigi Giussani Institute of Higher Education</p>
                  <p>Account Number: 9133750003</p>
                  <p>Branch: Luzira</p>
                </div>
              </div>
            </div>

            {/* Financial Aid */}
            <div className="bg-[#3d4d6f]/10 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-[#3d4d6f] mb-3">Financial Aid &amp; Payment Plans</h3>
              <p className="text-gray-700 text-sm mb-4">
                LGIHE offers installment payment plans, need-based bursaries, and special grants for students
                from disadvantaged backgrounds. Contact the finance office to learn more.
              </p>
              <a
                href="/admissions/contact"
                className="inline-block bg-[#3d4d6f] text-white px-6 py-2 rounded-lg hover:bg-[#2f3d57] transition-colors text-sm"
              >
                Contact Admissions
              </a>
            </div>
          </>
        )}

        {/* ── FUNCTIONAL FEES BREAKDOWN TAB ── */}
        {activeTab === 'functional' && (
          <div className="space-y-8">
            <div className="bg-blue-50 border-l-4 border-[#3d4d6f] p-4 text-sm text-gray-700">
              Functional fees cover registration, examinations, library, medical, and other student
              services. Some items are payable once only; others recur each year or semester.
            </div>
            {functionalBreakdowns.map((breakdown, bi) => (
              <div key={bi} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="bg-[#3d4d6f] text-white px-5 py-3 font-semibold text-sm">
                  {breakdown.programmes}
                </div>
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-gray-100">
                    {breakdown.items.map((item, ii) => (
                      <tr key={ii} className="hover:bg-gray-50">
                        <td className="px-5 py-3 text-gray-800">{item.label}</td>
                        <td className="px-5 py-3 text-gray-500 text-xs italic">{item.note ?? ''}</td>
                        <td className="px-5 py-3 text-right text-gray-700 whitespace-nowrap">
                          UGX {item.amount}/=
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-gray-50 font-bold">
                      <td className="px-5 py-3 text-[#3d4d6f]" colSpan={2}>Total</td>
                      <td className="px-5 py-3 text-right text-[#3d4d6f]">
                        UGX {breakdown.total}/=
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            ))}
          </div>
        )}

        {/* ── GRADUATION & CONVOCATION FEES TAB ── */}
        {activeTab === 'graduation' && (
          <div className="space-y-8">
            <div className="bg-blue-50 border-l-4 border-[#3d4d6f] p-4 text-sm text-gray-700">
              Graduation and convocation fees are payable by students in their final year of study,
              upon confirmation of completion of programme requirements.
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {graduationFees.map((gf, gi) => (
                <div key={gi} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                  <div className="bg-[#3d4d6f] text-white px-5 py-3 font-semibold text-sm">
                    {gf.level}
                  </div>
                  <table className="w-full text-sm">
                    <tbody className="divide-y divide-gray-100">
                      {gf.items.map((item, ii) => (
                        <tr key={ii} className="hover:bg-gray-50">
                          <td className="px-5 py-3 text-gray-700">{item.label}</td>
                          <td className="px-5 py-3 text-right text-gray-700 whitespace-nowrap">
                            UGX {item.amount}/=
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="bg-gray-50 font-bold">
                        <td className="px-5 py-3 text-[#3d4d6f]">Total</td>
                        <td className="px-5 py-3 text-right text-[#3d4d6f]">
                          UGX {gf.total}/=
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Important Notes – always visible */}
        <div className="mt-10 bg-yellow-50 border-l-4 border-yellow-400 p-4">
          <h4 className="font-bold text-gray-900 mb-2">Important Notes</h4>
          <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
            <li>All fees are quoted in Uganda Shillings (UGX) and are for the 2025/2026 academic year.</li>
            <li>Fees are subject to change and should be confirmed at the time of application.</li>
            <li>Late payment may attract a penalty fee.</li>
            <li>Fees once paid are non-refundable unless otherwise stated.</li>
          </ul>
        </div>
      </div>
    </PageTemplate>
  );
}
