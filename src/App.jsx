/* JDS Advisory LLP website — app code (pages, components, routing). */
import * as D from 'react';
import BackToTop from './BackToTop.jsx';
import { WEB3FORMS_ACCESS_KEY, WEB3FORMS_ENDPOINT } from './config.js';

const ci = D; // second React alias used by the original build
import {
  ArrowLeft as Ra,
  ArrowLeftRight as vh,
  ArrowRight as C_ee,
  ArrowUpRight as C_wh,
  BadgeCheck as kh,
  Banknote as jh,
  BookOpen as Nh,
  Briefcase as bh,
  Building as Sh,
  Building2 as Ch,
  Calculator as Eh,
  CalendarCheck as Ah,
  CalendarClock as Ph,
  ChartPie as Bh,
  ChevronRight as Fh,
  CircleAlert as Er,
  CircleCheck as Th,
  CircleDot as Rh,
  ClipboardCheck as Mh,
  Clock as Ih,
  Cpu as Dh,
  Factory as C__h,
  FileCheck as Lh,
  FileSearch as zh,
  FileText as Ru,
  Gavel as Oh,
  GitMerge as Wh,
  Globe as fl,
  Handshake as $h,
  Info as Uh,
  Landmark as Vh,
  Layers as Hh,
  LayoutDashboard as Qh,
  Lightbulb as qh,
  Linkedin as Mu,
  ListChecks as Gh,
  Lock as C_eo,
  Mail as C_ha,
  MapPin as Iu,
  Menu as Kh,
  PenLine as Yh,
  Phone as Du,
  PiggyBank as Xh,
  Pill as Jh,
  Plane as Zh,
  Presentation as ef,
  Receipt as ml,
  RefreshCw as tf,
  Rocket as nf,
  Scale as rf,
  Search as af,
  Server as sf,
  ShieldCheck as C_fa,
  ShoppingBag as C_of,
  TrendingUp as gl,
  TriangleAlert as lf,
  Users as _u,
  Wallet as cf,
  Workflow as uf,
  X as C_df,
  Zap as C_pf,
} from 'lucide-react';

const yl = [
    {
      label: 'Services',
      path: '/services',
      matchPrefix: !0,
    },
    {
      label: 'Industries',
      path: '/industries',
      matchPrefix: !0,
      aliases: ['/sectors'],
    },
    {
      label: 'Our Approach',
      path: '/approach',
    },
    {
      label: 'Insights',
      path: '/insights',
      matchPrefix: !0,
    },
    {
      label: 'About',
      path: '/about',
    },
    {
      label: 'Contact',
      path: '/contact',
    },
  ],
  C_hf = ({ currentPath: e, onNavigate: t }) => {
    const [n, r] = D.useState(!1),
      [s, i] = D.useState(!1),
      [o, l] = D.useState(() => (typeof window < 'u' ? window.innerWidth >= 1024 : !0));
    (D.useEffect(() => {
      if (typeof window > 'u') return;
      const p = window.matchMedia('(min-width: 1024px)'),
        m = (g) => {
          l(g.matches);
        };
      l(p.matches);
      try {
        return (p.addEventListener('change', m), () => p.removeEventListener('change', m));
      } catch {
        return (p.addListener(m), () => p.removeListener(m));
      }
    }, []),
      D.useEffect(() => {
        const p = () => {
          i(window.scrollY > 15);
        };
        return (window.addEventListener('scroll', p), () => window.removeEventListener('scroll', p));
      }, []),
      D.useEffect(() => {
        const p = (m) => {
          m.key === 'Escape' && n && r(!1);
        };
        return (window.addEventListener('keydown', p), () => window.removeEventListener('keydown', p));
      }, [n]));
    const c = (p) => {
        (t(p),
          r(!1),
          window.scrollTo({
            top: 0,
            behavior: 'smooth',
          }));
      },
      u = (p) => {
        var m;
        return !!(
          e === p.path ||
          ((m = p.aliases) != null && m.some((g) => e === g || e.startsWith(g + '/'))) ||
          (p.matchPrefix && e.startsWith(p.path))
        );
      };
    return (
      <header
        className={`sticky top-0 z-50 transition-all duration-200 ${s ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E5E7EB] py-3' : 'bg-white border-b border-[#E5E7EB] py-3.5'}`}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-6 xl:px-8">
          <div className="flex items-center justify-between gap-2 xl:gap-4">
            <a
              href="/"
              onClick={(p) => {
                (p.preventDefault(), c('/'));
              }}
              aria-label="JDS Advisory LLP Home"
              className="cursor-pointer group flex items-center gap-2.5 sm:gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057C2] rounded flex-shrink-0"
            >
              <img
                src="/images/logo.png"
                alt="JDS Advisory LLP"
                width={710}
                height={81}
                className="h-7 sm:h-8 w-auto transition-opacity group-hover:opacity-80"
              />
            </a>
            {o && (
              <nav
                className="hidden lg:flex items-center gap-1 xl:gap-2 typo-nav"
                aria-label="Primary Navigation"
              >
                {yl.map((p) => {
                  const m = u(p);
                  return (
                    <a
                      href={p.path}
                      onClick={(g) => {
                        (g.preventDefault(), c(p.path));
                      }}
                      aria-current={m ? 'page' : void 0}
                      className={`px-2.5 xl:px-3 py-2 font-medium transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057C2] rounded ${m ? 'text-[#0057C2] font-semibold border-b-2 border-[#0057C2]' : 'text-[#344B58] hover:text-[#0057C2]'}`}
                      key={p.path}
                    >
                      {p.label}
                    </a>
                  );
                })}
              </nav>
            )}
            <div className="hidden sm:flex items-center flex-shrink-0">
              <a
                href="/contact"
                onClick={(p) => {
                  (p.preventDefault(), c('/contact'));
                }}
                className="px-4 xl:px-5 py-2.5 bg-[#112B3A] hover:bg-[#0057C2] text-white typo-btn shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057C2] rounded whitespace-nowrap"
              >
                Contact us
              </a>
            </div>
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => r(!n)}
                className="p-2.5 text-[#112B3A] hover:text-[#0057C2] transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057C2] rounded"
                aria-label="Toggle navigation menu"
                aria-expanded={n}
                aria-controls="mobile-navigation-drawer"
              >
                {n ? <C_df className="w-6 h-6" /> : <Kh className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
        {n && (
          <div
            id="mobile-navigation-drawer"
            className="lg:hidden bg-white border-b border-[#E5E7EB] px-4 pt-4 pb-6 space-y-4"
          >
            <nav className="space-y-1 typo-nav-mobile" aria-label="Mobile navigation">
              {yl.map((p) => {
                const m = u(p);
                return (
                  <a
                    href={p.path}
                    onClick={(g) => {
                      (g.preventDefault(), c(p.path));
                    }}
                    aria-current={m ? 'page' : void 0}
                    className={`block w-full text-left px-3 py-2.5 rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057C2] ${m ? 'text-[#0057C2] font-semibold bg-[#F8F9FA]' : 'text-[#344B58] hover:bg-[#F8F9FA] hover:text-[#0057C2]'}`}
                    key={p.path}
                  >
                    {p.label}
                  </a>
                );
              })}
            </nav>
            <div className="pt-3 border-t border-[#E5E7EB]">
              <a
                href="/contact"
                onClick={(p) => {
                  (p.preventDefault(), c('/contact'));
                }}
                className="w-full py-3 px-4 text-center typo-btn bg-[#112B3A] hover:bg-[#0057C2] text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057C2] rounded shadow-sm flex items-center justify-center"
              >
                Contact us
              </a>
            </div>
          </div>
        )}
      </header>
    );
  },
  W = [
    {
      id: 'virtual-cfo',
      subServices: [
        {
          name: 'Virtual CFO',
          description:
            'CFO-level oversight, analysis and decision support on an ongoing basis, without the cost of a full-time appointment.',
        },
        {
          name: 'Budgeting, Forecasting and MIS',
          description:
            'Annual budgets, rolling forecasts and monthly management information, reviewed against actual performance.',
        },
        {
          name: 'Board, Investor and Lender Reporting',
          description: 'Board packs, investor updates and lender reporting prepared to an agreed calendar.',
        },
        {
          name: 'Compliance Diagnostics',
          description:
            'A review of statutory and regulatory compliance that identifies gaps and risks, with a plan to close them.',
        },
        {
          name: 'Regulatory Compliances',
          description:
            'Coordination of compliances with central, state and local authorities through a single point of contact.',
        },
        {
          name: 'Payroll Administration',
          description:
            'Payroll set-up and processing, statutory deductions and returns, and compliance with applicable labour laws.',
        },
      ],
      slug: 'virtual-cfo-strategic-finance',
      title: 'CFO Advisory & Virtual CFO',
      tagline:
        'Outsourced CFO leadership and finance oversight for businesses in India and abroad, on an ongoing basis.',
      badge: 'Monthly retainer',
      summary:
        'Our role goes beyond finance and accounting. We work with promoters and business owners as growth enablers, helping them make better decisions on profitability, cash flow, funding and growth. Our Virtual CFO practice provides CFO-level oversight without the cost of a full-time appointment. We take responsibility for budgeting, forecasting and management information, board and lender reporting, and the statutory, regulatory and payroll compliances that sit with the finance function, working with the owners and the accounts team in India and overseas.',
      problemSolved:
        'Growing businesses often outgrow a bookkeeping-led finance function before they can justify a full-time CFO. Management information arrives late, compliances are tracked informally, and discussions with banks, investors and the board take more of the owners’ time than they should.',
      institutionalPillars: [
        'Virtual CFO',
        'Budgeting, Forecasting and MIS',
        'Board, Investor and Lender Reporting',
        'Compliance Diagnostics',
        'Regulatory Compliances',
        'Payroll Administration',
      ],
      deliverables: [
        {
          title: 'Monthly MIS pack',
          description:
            'Profit, cash and working capital against budget and the prior year, with commentary on the key movements.',
        },
        {
          title: 'Budget and rolling forecast',
          description:
            'An annual budget prepared with management, and a cash and profit forecast updated each month.',
        },
        {
          title: 'Board and lender reporting',
          description:
            'Board packs, investor updates and lender information prepared to an agreed calendar and consistent with the books.',
        },
        {
          title: 'Compliance and payroll calendar',
          description:
            'Statutory, regulatory and payroll obligations for each entity, with owners, due dates and status.',
        },
      ],
      phases: [
        {
          phase: 'Phase 1',
          timeline: 'Weeks 1–3',
          name: 'Diagnose',
          summary: 'Review of the finance function, reporting and compliance position.',
          activities: [
            'Review of books, reports and banking arrangements',
            'Compliance diagnostic across entities',
            'Agreement of priorities with management',
          ],
        },
        {
          phase: 'Phase 2',
          timeline: 'Weeks 4–8',
          name: 'Establish',
          summary: 'Set up the reporting calendar, forecast and compliance tracker.',
          activities: [
            'MIS format and monthly timetable',
            'First budget and cash forecast',
            'Compliance and payroll calendar',
          ],
        },
        {
          phase: 'Phase 3',
          timeline: 'Ongoing',
          name: 'Lead',
          summary: 'Monthly CFO support on a retainer.',
          activities: [
            'Monthly performance and cash reviews',
            'Board, investor and lender meetings',
            'Support on funding and investment decisions',
          ],
        },
      ],
      idealFor: [
        'Owner-managed businesses that have outgrown their finance set-up',
        'Groups with several entities that need consistent reporting and compliance',
        'Businesses preparing to approach banks or investors',
        'Overseas groups with Indian operations, and Indian groups with entities abroad',
      ],
      leadPartner: '',
      metrics: [
        {
          label: 'Engagement',
          value: 'Monthly retainer',
        },
        {
          label: 'Reporting',
          value: 'Agreed monthly calendar',
        },
        {
          label: 'Coverage',
          value: 'India and overseas entities',
        },
      ],
      outcomes: [
        'Timely, reliable management information',
        'Compliances tracked and met across entities',
        'Well-prepared board, bank and investor discussions',
      ],
      scope: [
        'Virtual CFO',
        'Budgeting, Forecasting and MIS',
        'Board, Investor and Lender Reporting',
        'Compliance Diagnostics',
        'Regulatory Compliances',
        'Payroll Administration',
      ],
    },
    {
      id: 'global-bookkeeping',
      software: ['Xero', 'QuickBooks Online', 'MYOB', 'Sage', 'NetSuite'],
      subServices: [
        {
          name: 'Accounting and Bookkeeping',
          description:
            "Transaction processing, reconciliations and ledger maintenance in the client's own cloud accounting software, under local accounting standards.",
        },
        {
          name: 'Management Reporting',
          description:
            'Monthly management accounts, KPI dashboards and commentary for owners, boards and accounting firms.',
        },
        {
          name: 'Payroll Processing',
          description:
            'Payroll runs, payslips and payroll reports, including Single Touch Payroll (Australia) and RTI (UK) data prepared for approval.',
        },
        {
          name: 'Indirect Tax Workpapers',
          description:
            "BAS and GST (Australia), VAT under Making Tax Digital (UK) and sales tax (US) workpapers, for review and lodgement by the client's registered agent or accountant.",
        },
        {
          name: 'Year-end and Tax Return Preparation',
          description:
            "Year-end files, financial statements and income tax return preparation for review and lodgement by the client's accountant.",
        },
        {
          name: 'Audit Support',
          description: 'Working papers, schedules and audit file preparation for accounting and audit firms.',
        },
      ],
      slug: 'bookkeeping-uk-us-australia',
      title: 'Technology-led F&A Operations (KPO)',
      tagline:
        'Technology-led finance and accounting operations for businesses and accounting firms in the UK, the US and Australia, delivered from India.',
      badge: 'Monthly service',
      summary:
        'We take on the day-to-day finance function so that our clients’ own teams can concentrate on running the business. Automation does the routine work: bank feeds, rules-based coding and document capture. Our trained professionals then review each period’s books, resolve exceptions and prepare the reporting, working directly in the client’s own accounting platform. The service covers bookkeeping and accounting, management reports, payroll processing, VAT, GST and sales tax workpapers, year-end accounts, tax return preparation and audit support.',
      problemSolved:
        'For many growing businesses, and the accounting firms that support them, bookkeeping falls behind: transactions go uncoded, reconciliations lag by months, and the year-end file needs significant rework before the accounts and returns can be prepared.',
      institutionalPillars: [
        'Accounting and Bookkeeping',
        'Management Reporting',
        'Payroll Processing',
        'Indirect Tax Workpapers',
        'Year-end and Tax Return Preparation',
        'Audit Support',
      ],
      deliverables: [
        {
          title: 'Reconciled books every month',
          description:
            'All bank, card and payment-platform accounts reconciled to statements, with unexplained items listed and followed up.',
        },
        {
          title: 'Monthly management accounts',
          description:
            'Profit and loss, balance sheet, cash summary and key KPIs, with a short commentary on the key movements.',
        },
        {
          title: 'Payroll and indirect tax workpapers',
          description:
            'Payroll reports and BAS, GST, VAT or sales tax workpapers prepared from the books, for review and lodgement by the client’s registered agent or accountant.',
        },
        {
          title: 'Year-end and audit file',
          description:
            'Trial balance, reconciliations, supporting schedules and working papers, ready for the year-end accounts, tax return or audit.',
        },
      ],
      phases: [
        {
          phase: 'Phase 1',
          timeline: 'Weeks 1–2',
          name: 'Set up: access and catch-up plan',
          summary:
            'Agree scope, get read and post access to your software, and review where the books stand.',
          activities: [
            'Review of chart of accounts, bank feeds and open reconciliations',
            'A single consolidated list of missing documents and queries',
            'Agreed monthly calendar and turnaround times',
          ],
        },
        {
          phase: 'Phase 2',
          timeline: 'Weeks 2–6',
          name: 'Catch up: bring the books current',
          summary: 'Clear the backlog of uncoded transactions and old reconciling items.',
          activities: [
            'Coding and reconciling back months',
            'Clean-up of old receivables, payables and suspense balances',
            'First month-end close and management pack',
          ],
        },
        {
          phase: 'Phase 3',
          timeline: 'Monthly',
          name: 'Run: the monthly routine',
          summary: 'Books kept current and closed on the agreed date each month.',
          activities: [
            'Transaction processing and reconciliations',
            'Month-end close, management accounts and payroll',
            'Indirect tax workpapers, year-end and audit support',
          ],
        },
      ],
      idealFor: [
        'Small and mid-sized businesses in the UK, the US and Australia',
        'Accounting and audit firms that need trained, reliable additional capacity',
        'Founders who want current books without building an in-house team',
      ],
      leadPartner: '',
      metrics: [
        {
          label: 'Markets',
          value: 'UK · US · Australia',
        },
        {
          label: 'Close',
          value: 'Agreed date each month',
        },
        {
          label: 'Delivery',
          value: 'Automation-led, accountant-reviewed',
        },
      ],
      outcomes: [
        'Books that are current and reconciled every month',
        'Concise management accounts on an agreed date each month',
        'A complete, reconciled year-end file for your accountant',
      ],
      scope: [
        'Accounting and Bookkeeping',
        'Management Reporting',
        'Payroll Processing',
        'Indirect Tax Workpapers',
        'Year-end and Tax Return Preparation',
        'Audit Support',
      ],
    },
    {
      id: 'working-capital-treasury',
      subServices: [
        {
          name: 'Working Capital Management',
          description:
            'Review of the receivables, inventory and payables cycle to release cash and set realistic credit terms.',
        },
        {
          name: 'Cash Flow Forecasting',
          description:
            'Short-term and annual cash flow forecasts linked to the books and updated as conditions change.',
        },
        {
          name: 'Banking and Debt Advisory',
          description:
            'Assessment of existing facilities, and preparation of CMA data, project reports and proposals for new or renewed limits.',
        },
        {
          name: 'Debt Fund Raising',
          description:
            'Support in raising term loans, working capital limits and other non-equity funding, through to sanction.',
        },
        {
          name: 'Covenant Monitoring and Lender Reporting',
          description:
            'Tracking of financial covenants and timely, consistent reporting to banks and financial institutions.',
        },
        {
          name: 'Foreign Exchange and Treasury Policy',
          description:
            'Policies for foreign currency exposure, hedging and surplus funds, in line with FEMA requirements.',
        },
      ],
      slug: 'working-capital-treasury-advisory',
      title: 'Treasury, Working Capital & Debt',
      tagline:
        'Working capital, banking and debt advisory to release cash and put funding on a sound footing.',
      badge: 'Project or retainer',
      summary:
        'We review the working capital cycle to release cash tied up in receivables, inventory and payables, prepare cash flow forecasts linked to the books, and advise on banking and debt: assessment of existing facilities, preparation of CMA data and project reports, debt fund raising, covenant monitoring, and foreign exchange and treasury policy.',
      problemSolved:
        'Profitable businesses can still run short of cash. Customers pay late, inventory builds up, supplier terms tighten, and bank limits and covenants do not keep pace with growth.',
      institutionalPillars: [
        'Working Capital Management',
        'Cash Flow Forecasting',
        'Banking and Debt Advisory',
        'Debt Fund Raising',
        'Covenant Monitoring and Lender Reporting',
        'Foreign Exchange and Treasury Policy',
      ],
      deliverables: [
        {
          title: 'Working capital review',
          description:
            'Analysis of receivables, inventory and payables, with practical actions to release cash.',
        },
        {
          title: 'Cash flow forecast',
          description: 'A short-term and annual forecast linked to the books, updated as conditions change.',
        },
        {
          title: 'Banking proposal',
          description: 'CMA data, project report and supporting information for new or renewed facilities.',
        },
        {
          title: 'Treasury and covenant framework',
          description:
            'Covenant tracking, a lender reporting calendar, and a policy for foreign currency exposure and surplus funds.',
        },
      ],
      phases: [
        {
          phase: 'Phase 1',
          timeline: 'Weeks 1–2',
          name: 'Review',
          summary: 'Analyse the working capital cycle, facilities and funding needs.',
          activities: [
            'Receivables and inventory ageing',
            'Review of facility terms and covenants',
            'Cash flow baseline',
          ],
        },
        {
          phase: 'Phase 2',
          timeline: 'Weeks 3–6',
          name: 'Implement',
          summary: 'Put the agreed changes in place with your team.',
          activities: [
            'Collections and payment planning',
            'Cash flow forecast',
            'Treasury and foreign exchange policy',
          ],
        },
        {
          phase: 'Phase 3',
          timeline: 'As needed',
          name: 'Raise and monitor',
          summary: 'Support debt fund raising and ongoing lender reporting.',
          activities: ['Banking proposal and CMA data', 'Support at bank meetings', 'Covenant monitoring'],
        },
      ],
      idealFor: [
        'Growing businesses short of cash despite healthy sales',
        'Businesses renewing or seeking new bank facilities',
        'Companies with foreign currency exposure or significant inventory',
      ],
      leadPartner: '',
      metrics: [
        {
          label: 'Engagement',
          value: 'Project or retainer',
        },
        {
          label: 'Focus',
          value: 'Cash, banking and debt',
        },
        {
          label: 'Output',
          value: 'Action plan and lender-ready information',
        },
      ],
      outcomes: [
        'Cash released from the working capital cycle',
        'Facilities that fit the business',
        'Consistent, timely reporting to lenders',
      ],
      scope: [
        'Working Capital Management',
        'Cash Flow Forecasting',
        'Banking and Debt Advisory',
        'Debt Fund Raising',
        'Covenant Monitoring and Lender Reporting',
        'Foreign Exchange and Treasury Policy',
      ],
    },
    {
      id: 'finance-operations',
      subServices: [
        {
          name: 'Financial Reporting under Ind AS and IFRS',
          description:
            'Preparation and review of financial statements, and assessment of the impact of Ind AS, IFRS or US GAAP, including transition.',
        },
        {
          name: 'Accounting Advisory',
          description:
            'Documented accounting positions on complex areas such as revenue recognition, leases under Ind AS 116 and financial instruments.',
        },
        {
          name: 'Month-end Close and Consolidation',
          description: 'A structured close calendar, group consolidation and XBRL financial statements.',
        },
        {
          name: 'Pre-Audit Support',
          description:
            'Review of financial statements, schedules and reconciliations before the statutory audit.',
        },
        {
          name: 'Internal Audit and Internal Control Reviews',
          description:
            'Risk-based internal audit, and documentation and testing of internal financial controls, with support to remediate gaps.',
        },
        {
          name: 'Statutory and Special Purpose Audits',
          description:
            'Independent statutory audits and special purpose audits, such as grant utilisation and CSR spend, carried out separately from any advisory work for the same client.',
        },
      ],
      slug: 'finance-operations-controls-reporting',
      title: 'Controllership, Close & Reporting',
      tagline:
        'Financial reporting, close, controls and audit services that give the board reliable numbers.',
      badge: 'Project, retainer or audit',
      summary:
        'We prepare and review financial statements under Ind AS, IFRS and US GAAP, advise on complex accounting positions, and set up a month-end close and consolidation the team can sustain. We provide pre-audit support, internal audit and internal financial control reviews, and statutory and special purpose audits, with audit work kept independent of advisory work for the same client.',
      problemSolved:
        'When the close has no fixed routine and accounting positions are not documented, reports arrive late, balances go unreconciled, controls are untested and the audit becomes a clean-up exercise.',
      institutionalPillars: [
        'Financial Reporting under Ind AS and IFRS',
        'Accounting Advisory',
        'Month-end Close and Consolidation',
        'Pre-Audit Support',
        'Internal Audit and Internal Control Reviews',
        'Statutory and Special Purpose Audits',
      ],
      deliverables: [
        {
          title: 'Financial statements',
          description:
            'Financial statements and notes prepared or reviewed under the applicable framework, with Ind AS or IFRS impact assessments where needed.',
        },
        {
          title: 'Accounting position papers',
          description:
            'Documented positions on complex areas such as revenue, leases and financial instruments.',
        },
        {
          title: 'Close and consolidation pack',
          description:
            'Month-end timetable, reconciled balance sheet, group consolidation and XBRL financial statements.',
        },
        {
          title: 'Internal audit and control report',
          description:
            'Findings on control design and operation, ranked by risk, with agreed actions and owners.',
        },
      ],
      phases: [
        {
          phase: 'Phase 1',
          timeline: 'Weeks 1–2',
          name: 'Review',
          summary: 'Assess reporting, the close and the control environment.',
          activities: [
            'Walk-through of the close',
            'Review of accounting policies',
            'Risk and control assessment',
          ],
        },
        {
          phase: 'Phase 2',
          timeline: 'Weeks 3–8',
          name: 'Establish',
          summary: 'Put the close, reporting and controls in place.',
          activities: [
            'Close calendar and reconciliations',
            'Accounting position papers',
            'Control documentation and testing',
          ],
        },
        {
          phase: 'Phase 3',
          timeline: 'Ongoing',
          name: 'Report and assure',
          summary: 'Periodic reporting, pre-audit support and internal audit.',
          activities: ['Quarterly and annual reporting', 'Pre-audit review', 'Internal audit cycles'],
        },
      ],
      idealFor: [
        'Companies moving to Ind AS or IFRS, or reporting to an overseas parent',
        'Businesses facing a first statutory audit or a more demanding one',
        'Boards that want independent assurance on controls',
      ],
      leadPartner: '',
      metrics: [
        {
          label: 'Engagement',
          value: 'Project, retainer or audit',
        },
        {
          label: 'Standards',
          value: 'Ind AS · IFRS · US GAAP',
        },
        {
          label: 'Output',
          value: 'Reconciled, documented accounts',
        },
      ],
      outcomes: [
        'Accounts on an agreed timetable',
        'Documented accounting positions and tested controls',
        'A smoother, shorter audit',
      ],
      scope: [
        'Financial Reporting under Ind AS and IFRS',
        'Accounting Advisory',
        'Month-end Close and Consolidation',
        'Pre-Audit Support',
        'Internal Audit and Internal Control Reviews',
        'Statutory and Special Purpose Audits',
      ],
    },
    {
      id: 'finance-transformation',
      subServices: [
        {
          name: 'ERP Selection and Implementation Support',
          description:
            'Finance requirements, system selection, chart of accounts design and data migration checks for ERPs such as Tally, Zoho, SAP Business One and Microsoft Dynamics.',
        },
        {
          name: 'Business Process Re-engineering',
          description:
            'Redesign of order-to-cash, procure-to-pay and record-to-report processes to remove duplication and handle exceptions.',
        },
        {
          name: 'IT and ERP Controls Review',
          description: 'Review of IT general controls, user access and application controls within the ERP.',
        },
        {
          name: 'Reporting Automation and Dashboards',
          description:
            "Automated management reports and dashboards built on the client's own data, in tools such as Power BI.",
        },
        {
          name: 'Automation and AI in Finance',
          description:
            'Identification and implementation of automation and AI use cases in finance, with controls kept in place.',
        },
        {
          name: 'Enterprise Risk Management',
          description:
            'Identification and assessment of strategic, operational, compliance and reporting risks, with owners and controls.',
        },
      ],
      slug: 'finance-transformation-erp-data-ai',
      title: 'Finance Transformation, Data & AI',
      tagline: 'ERP, process, controls and automation work designed around how finance needs to operate.',
      badge: 'Project',
      summary:
        'We support ERP selection and implementation from a finance perspective, re-engineer core finance processes, review IT and ERP controls, and build automated reporting and dashboards on the client’s own data. We identify practical uses of automation and AI in finance, and help management set up an enterprise risk framework with clear owners and controls.',
      problemSolved:
        'Many businesses run an ERP that finance has learned to work around. Reports still come from spreadsheets, data is entered twice, access controls are weak and risks are managed informally.',
      institutionalPillars: [
        'ERP Selection and Implementation Support',
        'Business Process Re-engineering',
        'IT and ERP Controls Review',
        'Reporting Automation and Dashboards',
        'Automation and AI in Finance',
        'Enterprise Risk Management',
      ],
      deliverables: [
        {
          title: 'Finance requirements and design',
          description: 'Requirements, chart of accounts and report design agreed before configuration.',
        },
        {
          title: 'Process maps',
          description:
            'Current and redesigned order-to-cash, procure-to-pay and record-to-report processes, with exception handling.',
        },
        {
          title: 'Controls review report',
          description:
            'Findings on IT general controls, user access and application controls, with remediation steps.',
        },
        {
          title: 'Reporting and automation plan',
          description:
            'Dashboards and automated reports, and a prioritised list of automation and AI use cases with the controls each needs.',
        },
      ],
      phases: [
        {
          phase: 'Phase 1',
          timeline: 'Weeks 1–3',
          name: 'Assess',
          summary: 'Review systems, processes, controls and risks.',
          activities: ['Process walk-throughs', 'Systems and access review', 'Risk register'],
        },
        {
          phase: 'Phase 2',
          timeline: 'Weeks 4–10',
          name: 'Design and implement',
          summary: 'Work with management and the implementation team on design and build.',
          activities: ['Chart of accounts and reports', 'Process redesign', 'Dashboard build and testing'],
        },
        {
          phase: 'Phase 3',
          timeline: 'Go-live and after',
          name: 'Stabilise',
          summary: 'Check the migration and embed the new ways of working.',
          activities: [
            'Opening balance and data checks',
            'First close on the new system',
            'Automation roll-out',
          ],
        },
      ],
      idealFor: [
        'Businesses selecting or replacing an ERP',
        'Companies whose reporting still depends on spreadsheets',
        'Management teams that want automation and AI with proper controls',
      ],
      leadPartner: '',
      metrics: [
        {
          label: 'Engagement',
          value: 'Fixed-scope project',
        },
        {
          label: 'Focus',
          value: 'Systems, processes, controls',
        },
        {
          label: 'Approach',
          value: 'Finance-led',
        },
      ],
      outcomes: [
        'Systems finance can rely on',
        'Reports that come straight from the books',
        'Fewer manual steps and clearer ownership of risk',
      ],
      scope: [
        'ERP Selection and Implementation Support',
        'Business Process Re-engineering',
        'IT and ERP Controls Review',
        'Reporting Automation and Dashboards',
        'Automation and AI in Finance',
        'Enterprise Risk Management',
      ],
    },
    {
      id: 'hr-services',
      subServices: [
        {
          name: 'HR Policies, Handbook and Structure',
          description:
            'Employee handbook, code of conduct, leave, travel, reimbursement and WFH policies, letter templates, organisation chart and job descriptions, aligned with Shops & Establishments rules and the Labour Codes.',
        },
        {
          name: 'Payroll Processing and Salary Structuring',
          description:
            'Monthly payroll and payslips, tax-efficient CTC structures, TDS on salary, Form 16, investment-proof verification and full & final settlements.',
        },
        {
          name: 'Statutory and Labour Law Compliance',
          description:
            'PF, ESIC, Professional Tax, Labour Welfare Fund, gratuity, bonus and maternity benefit, Shops & Establishments registrations, statutory registers and the transition to the Labour Codes.',
        },
        {
          name: 'Recruitment and Onboarding Support',
          description:
            'Manpower planning and hiring budgets, job descriptions, screening and interview frameworks, background verification and structured induction.',
        },
        {
          name: 'Performance and Compensation Management',
          description:
            'KRA and KPI frameworks, appraisal cycles, salary benchmarking, increment matrices, incentive and variable-pay schemes, and ESOP advisory with our tax team.',
        },
        {
          name: 'HR Audit and Due Diligence',
          description:
            'Labour law and payroll compliance audit, review of contracts, policies and records, contingent liabilities and a prioritised remediation plan, especially before fundraising, an acquisition or an IPO.',
        },
        {
          name: 'POSH Compliance',
          description:
            'POSH policy, constitution and orientation of the Internal Committee, employee awareness sessions and annual report filing under the POSH Act, 2013.',
        },
        {
          name: 'HR Technology and Outsourced HR Desk',
          description:
            'HRMS and payroll software selection and implementation, attendance and leave automation, HR MIS dashboards and a Virtual HR Manager on retainer.',
        },
      ],
      slug: 'hr-services',
      title: 'HR Services',
      tagline: 'People, payroll and compliance, managed with the precision of a professional firm.',
      badge: 'Retainer or project',
      summary:
        'We help start-ups, SMEs, family businesses and Indian subsidiaries of foreign companies set up, run and strengthen their HR function: HR policies and structure, payroll and salary structuring, statutory and labour law compliance, recruitment and onboarding, performance and compensation, HR audits, POSH compliance and HR technology. We work as a one-time project or as an ongoing outsourced HR and payroll partner.',
      problemSolved:
        'A growing business needs payroll that is right every month, full statutory compliance and clear policies. Because HR sits close to finance, tax and legal compliance, we work alongside our tax and accounting teams, so payroll, TDS, statutory dues and the books stay aligned and issues are found early, not during an inspection or due diligence.',
      institutionalPillars: [
        'HR Policies, Handbook and Structure',
        'Payroll Processing and Salary Structuring',
        'Statutory and Labour Law Compliance',
        'Recruitment and Onboarding Support',
        'Performance and Compensation Management',
        'HR Audit and Due Diligence',
        'POSH Compliance',
        'HR Technology and Outsourced HR Desk',
      ],
      deliverables: [
        {
          title: 'Policies and documentation',
          description: 'Employee handbook, HR policies, letter templates and job descriptions.',
        },
        {
          title: 'Payroll',
          description: 'Monthly payroll register, payslips, TDS working, Form 16 and full & final statements.',
        },
        {
          title: 'Compliance',
          description: 'Registrations, challans, returns, statutory registers and a compliance calendar.',
        },
        {
          title: 'Review and audit',
          description: 'HR audit report, gap analysis, remediation plan and due-diligence notes.',
        },
        {
          title: 'Management reporting',
          description: 'Monthly HR MIS covering headcount, attrition, payroll cost and compliance status.',
        },
      ],
      phases: [
        {
          phase: 'Step 1',
          timeline: 'Step 1',
          name: 'Diagnose',
          summary: 'Understand your structure, headcount, current practices and compliance status.',
          activities: ['Structure and headcount', 'Current HR practices', 'Compliance status'],
        },
        {
          phase: 'Step 2',
          timeline: 'Step 2',
          name: 'Design',
          summary: 'Build policies, salary structures, processes and a compliance calendar for your business.',
          activities: ['Policies and handbook', 'Salary structures', 'Compliance calendar'],
        },
        {
          phase: 'Step 3',
          timeline: 'Step 3',
          name: 'Implement',
          summary: 'Roll out systems, documentation, registrations and payroll, with training for your team.',
          activities: ['Systems and documentation', 'Registrations and payroll', 'Team training'],
        },
        {
          phase: 'Step 4',
          timeline: 'Step 4',
          name: 'Sustain',
          summary:
            'Run monthly payroll and compliance, give periodic reviews and MIS, and keep you updated on law changes.',
          activities: ['Monthly payroll and compliance', 'Periodic reviews and MIS', 'Law-change updates'],
        },
      ],
      idealFor: [
        'Start-ups and new entities setting up HR, payroll and registrations for the first time',
        'Growing SMEs that have outgrown spreadsheets and need structured HR',
        'Foreign subsidiaries and branch offices needing a local HR and payroll partner in India',
        'Companies preparing for fundraising, M&A or an IPO that need HR due diligence',
      ],
      leadPartner: '',
      metrics: [
        {
          label: 'Engagement',
          value: 'Project, retainer or Virtual HR',
        },
        {
          label: 'Focus',
          value: 'People, payroll, compliance',
        },
        {
          label: 'Scale',
          value: '5 to 500+ employees',
        },
      ],
      outcomes: [
        'Correct, on-time payroll every month',
        'Inspection-ready statutory compliance',
        'HR that holds up to investor and acquirer due diligence',
      ],
      scope: [
        'HR Policies, Handbook and Structure',
        'Payroll Processing and Salary Structuring',
        'Statutory and Labour Law Compliance',
        'Recruitment and Onboarding Support',
        'Performance and Compensation Management',
        'HR Audit and Due Diligence',
        'POSH Compliance',
        'HR Technology and Outsourced HR Desk',
      ],
    },
    {
      id: 'tax-regulatory',
      subServices: [
        {
          name: 'Tax Planning and Advisory',
          description:
            'Tax strategy, review of contracts and transactions, tax due diligence and tax efficiency analysis.',
        },
        {
          name: 'Cross-Border Taxation',
          description:
            'Holding structures, permanent establishment risk, repatriation of funds, lower withholding certificates and advance rulings.',
        },
        {
          name: 'Transfer Pricing',
          description:
            'Transfer pricing policy, benchmarking and documentation, Master File and Country-by-Country Reporting, and support with safe harbour and advance pricing agreements.',
        },
        {
          name: 'Indirect Taxation (GST)',
          description:
            'GST registration, returns, reconciliations, refunds and advice on structuring transactions.',
        },
        {
          name: 'Expatriate and HNI Taxation',
          description:
            'Tax and social security for employees on assignment and for high-net-worth individuals, including employee stock option plans.',
        },
        {
          name: 'Tax Audit and Compliance',
          description: 'Tax audits, income tax returns, TDS compliance and advance tax computations.',
        },
        {
          name: 'Representation and Dispute Resolution',
          description:
            'Responses to notices, assessments and appeals before the tax authorities and appellate tribunals.',
        },
        {
          name: 'Corporate and Regulatory Advisory',
          description:
            'FEMA, FDI and company law advice, including entry strategy for foreign businesses: liaison or branch office, LLP, subsidiary or joint venture.',
        },
        {
          name: 'Secretarial Compliances',
          description:
            'ROC filings, statutory registers, board and general meeting minutes, and changes in directors and capital.',
        },
      ],
      slug: 'tax-regulatory-advisory',
      title: 'Tax & Regulatory Advisory',
      tagline: 'Direct tax, GST, transfer pricing, international tax and regulatory advisory and compliance.',
      badge: 'Project or retainer',
      summary:
        'We advise on direct and indirect tax and on the regulatory framework that comes with growth: tax planning, cross-border taxation, transfer pricing, GST, expatriate and HNI taxation, tax audit and compliance, and representation before the tax authorities. We also advise on FEMA, FDI and company law, including entry strategy for foreign businesses, and handle secretarial compliances.',
      problemSolved:
        'As businesses add entities, states and countries, tax and compliance obligations multiply. Deadlines are missed, positions are taken without review and structuring decisions are made before the tax effect is known.',
      institutionalPillars: [
        'Tax Planning and Advisory',
        'Cross-Border Taxation',
        'Transfer Pricing',
        'Indirect Taxation (GST)',
        'Expatriate and HNI Taxation',
        'Tax Audit and Compliance',
        'Representation and Dispute Resolution',
        'Corporate and Regulatory Advisory',
        'Secretarial Compliances',
      ],
      deliverables: [
        {
          title: 'Compliance calendar',
          description: 'Every tax and regulatory deadline for each entity, with an owner and a review step.',
        },
        {
          title: 'Advisory and structuring note',
          description:
            'Written advice on the tax and regulatory effect of a transaction, structure or market entry.',
        },
        {
          title: 'Transfer pricing documentation',
          description:
            'Benchmarking and documentation, including the Master File and Country-by-Country Reporting where required.',
        },
        {
          title: 'Representation support',
          description:
            'Responses to notices, assessments and appeals, with the history of each matter kept in one place.',
        },
      ],
      phases: [
        {
          phase: 'Phase 1',
          timeline: 'Weeks 1–3',
          name: 'Review',
          summary: 'Map obligations and review current positions.',
          activities: ['Obligations by entity', 'Review of filings and positions', 'Open notices'],
        },
        {
          phase: 'Phase 2',
          timeline: 'Weeks 3–6',
          name: 'Set up',
          summary: 'Put the calendar, owners and review steps in place.',
          activities: ['Compliance calendar', 'Owners and reviews', 'Priority fixes'],
        },
        {
          phase: 'Phase 3',
          timeline: 'Ongoing',
          name: 'Advise',
          summary: 'Advise as decisions and transactions come up.',
          activities: [
            'Advisory and structuring',
            'Periodic compliance reviews',
            'Representation and appeals',
          ],
        },
      ],
      idealFor: [
        'Groups with several entities, states or countries',
        'Foreign businesses entering India, and Indian businesses going abroad',
        'Individuals and employees with cross-border tax matters',
      ],
      leadPartner: '',
      metrics: [
        {
          label: 'Engagement',
          value: 'Project or retainer',
        },
        {
          label: 'Focus',
          value: 'Direct tax, GST, TP, regulatory',
        },
        {
          label: 'Output',
          value: 'Written advice and compliance calendar',
        },
      ],
      outcomes: [
        'Deadlines tracked and met',
        'Tax positions reviewed before they are filed',
        'Decisions made with the tax and regulatory effect known',
      ],
      scope: [
        'Tax Planning and Advisory',
        'Cross-Border Taxation',
        'Transfer Pricing',
        'Indirect Taxation (GST)',
        'Expatriate and HNI Taxation',
        'Tax Audit and Compliance',
        'Representation and Dispute Resolution',
        'Corporate and Regulatory Advisory',
        'Secretarial Compliances',
      ],
    },
  ],
  C_ff = ({ onNavigate: e }) => {
    const t = (n) => {
      (e(n),
        window.scrollTo({
          top: 0,
          behavior: 'smooth',
        }));
    };
    return (
      <footer className="bg-[#051C2C] text-white border-t border-[#1E293B] typo-footer font-sans">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="space-y-5">
              <a
                href="/"
                className="flex items-center gap-3 cursor-pointer group"
                onClick={(n) => {
                  (n.preventDefault(), t('/'));
                }}
              >
                <img
                  src="/images/logo-white.png"
                  alt="JDS Advisory LLP"
                  width={710}
                  height={81}
                  loading="lazy"
                  className="h-8 w-auto transition-opacity group-hover:opacity-80"
                />
              </a>
              <p className="typo-eyebrow text-white/90">Advisory &amp; Consultants</p>
              <p className="typo-footer text-white/80 pr-2 max-w-sm">
                Advisors and consultants to growing businesses. Virtual CFO, finance advisory, tax and GST,
                HR and payroll services, and technology-led finance and accounting operations for clients in
                India and abroad.
              </p>
              <div className="pt-2 typo-footer text-white/90 space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <Iu className="w-4 h-4 text-[#9CC3F5] shrink-0 mt-1" />
                  <span className="text-white/80">
                    1 Upper, Navdeep Complex
                    <br />
                    Nr Avon School, Opp Sarthi Bungalows
                    <br />
                    Memnagar, Ahmedabad, Gujarat 380052
                    <br />
                    India
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Du className="w-4 h-4 text-[#9CC3F5] shrink-0" />
                  <a href="tel:+919377384031" className="text-white/90 hover:underline">
                    +91 93773 84031
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <C_ha className="w-4 h-4 text-[#9CC3F5] shrink-0" />
                  <a
                    href="mailto:info@jdsadvisoryllp.com"
                    className="text-white font-medium hover:underline transition-colors break-all"
                  >
                    info@jdsadvisoryllp.com
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mu className="w-4 h-4 text-[#9CC3F5] shrink-0" aria-hidden="true" />
                  <a
                    href="https://www.linkedin.com/company/jdsadvisoryllp/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[44px] text-white/90 hover:underline"
                  >
                    LinkedIn<span className="sr-only">{' (opens in a new tab)'}</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h5 className="typo-eyebrow text-white border-b border-[#1E293B] pb-2">Services</h5>
              <ul className="space-y-1 typo-footer text-white/80">
                {W.map((n) => (
                  <li key={n.id}>
                    <a
                      href={`/services/${n.slug}`}
                      onClick={(r) => {
                        (r.preventDefault(), t(`/services/${n.slug}`));
                      }}
                      className="hover:text-white transition-colors text-left block py-1.5"
                    >
                      {n.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h5 className="typo-eyebrow text-white border-b border-[#1E293B] pb-2">Navigation</h5>
              <ul className="space-y-1 typo-footer text-white/80">
                <li>
                  <a
                    href="/services"
                    onClick={(n) => {
                      (n.preventDefault(), t('/services'));
                    }}
                    className="hover:text-white transition-colors block py-1.5"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="/industries"
                    onClick={(n) => {
                      (n.preventDefault(), t('/industries'));
                    }}
                    className="hover:text-white transition-colors block py-1.5"
                  >
                    Industries
                  </a>
                </li>
                <li>
                  <a
                    href="/approach"
                    onClick={(n) => {
                      (n.preventDefault(), t('/approach'));
                    }}
                    className="hover:text-white transition-colors block py-1.5"
                  >
                    Our Approach
                  </a>
                </li>
                <li>
                  <a
                    href="/insights"
                    onClick={(n) => {
                      (n.preventDefault(), t('/insights'));
                    }}
                    className="hover:text-white transition-colors block py-1.5"
                  >
                    Insights
                  </a>
                </li>
                <li>
                  <a
                    href="/about"
                    onClick={(n) => {
                      (n.preventDefault(), t('/about'));
                    }}
                    className="hover:text-white transition-colors block py-1.5"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    onClick={(n) => {
                      (n.preventDefault(), t('/contact'));
                    }}
                    className="hover:text-white transition-colors block py-1.5"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h5 className="typo-eyebrow text-white border-b border-[#1E293B] pb-2">Legal</h5>
              <ul className="space-y-1 typo-footer text-white/80">
                <li>
                  <a
                    href="/privacy"
                    onClick={(n) => {
                      (n.preventDefault(), t('/privacy'));
                    }}
                    className="hover:text-white transition-colors block py-1.5"
                  >
                    Privacy
                  </a>
                </li>
                <li>
                  <a
                    href="/terms"
                    onClick={(n) => {
                      (n.preventDefault(), t('/terms'));
                    }}
                    className="hover:text-white transition-colors block py-1.5"
                  >
                    Terms of use and disclaimer
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-8 border-t border-[#1E293B] flex flex-col md:flex-row items-center justify-between gap-4 typo-footer text-white/80">
            <div className="text-center md:text-left">
              © 2026 JDS Advisory LLP. All rights reserved.
            </div>
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-6 gap-y-2">
              <a
                href="/privacy"
                onClick={(n) => {
                  (n.preventDefault(), t('/privacy'));
                }}
                className="hover:text-white transition-colors"
              >
                Privacy
              </a>
              <a
                href="/terms"
                onClick={(n) => {
                  (n.preventDefault(), t('/terms'));
                }}
                className="hover:text-white transition-colors"
              >
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>
    );
  },
  C_cs = ({ onNavigate: e }) => {
    const t = (n) => {
      (e(n),
        window.scrollTo({
          top: 0,
          behavior: 'smooth',
        }));
    };
    return (
      <div className="bg-[#F8F9FA] min-h-[70vh] flex items-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
        <div className="max-w-3xl mx-auto w-full">
          <div className="bg-white border border-[#E5E7EB] border-l-4 border-l-[#0057C2] p-8 sm:p-12 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#0057C2]" />
              <span className="typo-eyebrow text-[#0057C2]">Error 404 · Page not found</span>
            </div>
            <h1 className="typo-h1 mb-6 text-[#112B3A]">We can’t find that page</h1>
            <p className="typo-intro mb-6 text-[#344B58]">
              The page you are looking for does not exist or has moved.
            </p>
            <p className="typo-body mb-8 text-[#4F6270]">
              Please check the address, or go back to the home page.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2 border-t border-[#E5E7EB]">
              <a
                href="/"
                onClick={(n) => {
                  (n.preventDefault(), t('/'));
                }}
                className="typo-btn bg-[#112B3A] text-white hover:bg-[#0057C2] px-6 py-3 transition-colors inline-flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#0057C2] focus:ring-offset-2"
              >
                <Ra className="w-4 h-4 shrink-0" />
                <span>Back to home</span>
              </a>
              <a
                href="/contact"
                onClick={(n) => {
                  (n.preventDefault(), t('/contact'));
                }}
                className="typo-btn bg-white text-[#112B3A] border border-[#E5E7EB] hover:bg-[#F8F9FA] px-6 py-3 transition-colors inline-flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#0057C2] focus:ring-offset-2"
              >
                <span>Contact us</span>
                <C_ee className="w-4 h-4 shrink-0" />
              </a>
            </div>
            <div className="mt-8 pt-6 border-t border-[#E5E7EB]">
              <span className="typo-eyebrow text-[#4F6270] block mb-3">Core Practice Areas</span>
              <div className="flex flex-wrap gap-x-6 gap-y-2 typo-footer text-[#4F6270]">
                <a
                  href="/services"
                  onClick={(n) => {
                    (n.preventDefault(), t('/services'));
                  }}
                  className="hover:text-[#0057C2] transition-colors"
                >
                  Services
                </a>
                <span className="text-[#E5E7EB]">•</span>
                <a
                  href="/industries"
                  onClick={(n) => {
                    (n.preventDefault(), t('/industries'));
                  }}
                  className="hover:text-[#0057C2] transition-colors"
                >
                  Industries
                </a>
                <span className="text-[#E5E7EB]">•</span>
                <a
                  href="/approach"
                  onClick={(n) => {
                    (n.preventDefault(), t('/approach'));
                  }}
                  className="hover:text-[#0057C2] transition-colors"
                >
                  Our Approach
                </a>
                <span className="text-[#E5E7EB]">•</span>
                <a
                  href="/insights"
                  onClick={(n) => {
                    (n.preventDefault(), t('/insights'));
                  }}
                  className="hover:text-[#0057C2] transition-colors"
                >
                  Insights
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  },
  or = [
    {
      id: 'manufacturing-engineering',
      slug: 'manufacturing-engineering',
      name: 'Manufacturing & Engineering',
      title: 'Manufacturing & Engineering',
      tagline:
        'Stock that agrees with the books, product costs you can price on, and bank limits that keep up.',
      heroDescription:
        'Manufacturers carry raw material, work in progress and finished goods, and usually give customers credit. Cash is tied up for long periods, and small differences in stock or costing add up quickly.',
      imagePath: '/images/sector-manufacturing.webp',
      imageAlt: 'Machinery on a factory floor',
      challenges: [
        'Long cash cycles from bulk buying and customer credit',
        'Differences between physical stock and the books',
        'Bank limits that depend on stock and debtor statements',
        'Product costs and margins that are hard to pin down',
      ],
      keyChallenges: [
        'Long cash cycles from bulk buying and customer credit',
        'Differences between physical stock and the books',
        'Bank limits that depend on stock and debtor statements',
        'Product costs and margins that are hard to pin down',
      ],
      advisorySolutions: [
        'Regular stock counts and monthly stock reconciliation',
        'A reliable process for stock and debtor statements to the bank',
        'Standard costing and monthly margin review',
        'Cash flow forecasts that follow the buying cycle',
      ],
      interventions: [
        'Regular stock counts and monthly stock reconciliation',
        'A reliable process for stock and debtor statements to the bank',
        'Standard costing and monthly margin review',
        'Cash flow forecasts that follow the buying cycle',
      ],
      representativeWork:
        'Usually a stock and debtor review, followed by a cash flow forecast and a monthly margin report.',
      metrics: [
        {
          label: 'Focus',
          value: 'Stock and costing',
        },
        {
          label: 'Cash',
          value: 'Debtors and stock',
        },
        {
          label: 'Banking',
          value: 'Lender statements',
        },
      ],
    },
    {
      id: 'infra-epc',
      slug: 'infrastructure-projects-energy',
      name: 'Infrastructure, Projects & Energy',
      title: 'Infrastructure, Projects & Energy',
      tagline: 'Cash and profit tracked by project, with retentions and guarantees under control.',
      heroDescription:
        'Project businesses spend ahead of billing, wait for certification and carry retentions and bank guarantees for years. Profit and cash need to be tracked project by project, not just for the company as a whole.',
      imagePath: '/images/sector-infrastructure.webp',
      imageAlt: 'Power transmission lines at dusk',
      challenges: [
        'Spending ahead of billing and certification',
        'Retention money and guarantees tied up for long periods',
        'Profit by project that is not visible until the end',
        'Several sites, entities or joint arrangements to report on',
      ],
      keyChallenges: [
        'Spending ahead of billing and certification',
        'Retention money and guarantees tied up for long periods',
        'Profit by project that is not visible until the end',
        'Several sites, entities or joint arrangements to report on',
      ],
      advisorySolutions: [
        'Project-wise cash flow forecasts',
        'A register of retentions and bank guarantees with follow-up dates',
        'Monthly project profit reporting',
        'Consistent reporting across entities and sites',
      ],
      interventions: [
        'Project-wise cash flow forecasts',
        'A register of retentions and bank guarantees with follow-up dates',
        'Monthly project profit reporting',
        'Consistent reporting across entities and sites',
      ],
      representativeWork: 'Usually a project-wise cash forecast and a register of retentions and guarantees.',
      metrics: [
        {
          label: 'Focus',
          value: 'Project cash flow',
        },
        {
          label: 'Reporting',
          value: 'By project',
        },
        {
          label: 'Banking',
          value: 'Guarantees and limits',
        },
      ],
    },
    {
      id: 'pharma-life-sciences',
      slug: 'pharmaceuticals-life-sciences',
      name: 'Pharmaceuticals & Life Sciences',
      title: 'Pharmaceuticals & Life Sciences',
      tagline: 'Batch costs, stock and compliance records that hold together.',
      heroDescription:
        'Pharmaceutical and life sciences businesses deal with batch production, expiry-dated stock, regulatory spending and, often, export receivables. Finance needs accurate batch costs and stock values, and records that stand up to review.',
      imagePath: '/images/sector-pharma.webp',
      imageAlt: 'A scientist working in a pharmaceutical laboratory',
      challenges: [
        'Batch costing and yield differences',
        'Expiry-dated and slow-moving stock',
        'Export receivables and foreign currency',
        'Research and regulatory spending to track and justify',
      ],
      keyChallenges: [
        'Batch costing and yield differences',
        'Expiry-dated and slow-moving stock',
        'Export receivables and foreign currency',
        'Research and regulatory spending to track and justify',
      ],
      advisorySolutions: [
        'Batch-wise costing and monthly yield review',
        'Stock ageing and expiry reporting',
        'Receivables and currency reporting',
        'Clear tracking of research and regulatory costs',
      ],
      interventions: [
        'Batch-wise costing and monthly yield review',
        'Stock ageing and expiry reporting',
        'Receivables and currency reporting',
        'Clear tracking of research and regulatory costs',
      ],
      representativeWork:
        'Usually a review of batch costing and stock ageing, followed by a monthly margin report.',
      metrics: [
        {
          label: 'Focus',
          value: 'Batch costing',
        },
        {
          label: 'Stock',
          value: 'Ageing and expiry',
        },
        {
          label: 'Reporting',
          value: 'Monthly margins',
        },
      ],
    },
    {
      id: 'consumer-distribution',
      slug: 'consumer-products-distribution',
      name: 'Consumer Products & Distribution',
      title: 'Consumer Products & Distribution',
      tagline: 'Margins by channel and product, and cash that is not stuck with distributors.',
      heroDescription:
        'Consumer and distribution businesses sell through many channels, offer schemes and discounts, and hold stock across locations. Margins can look healthy overall while some channels or products lose money.',
      imagePath: '/images/sector-consumer.webp',
      imageAlt: 'Goods stacked in a distribution warehouse',
      challenges: [
        'Schemes, discounts and returns that blur true margins',
        'Stock held across warehouses and distributors',
        'Receivables spread across many customers',
        'Different margins by channel that are hard to compare',
      ],
      keyChallenges: [
        'Schemes, discounts and returns that blur true margins',
        'Stock held across warehouses and distributors',
        'Receivables spread across many customers',
        'Different margins by channel that are hard to compare',
      ],
      advisorySolutions: [
        'Margin reporting by channel and product',
        'Scheme and discount reconciliation',
        'Stock and receivables reporting by location',
        'A simple monthly performance pack',
      ],
      interventions: [
        'Margin reporting by channel and product',
        'Scheme and discount reconciliation',
        'Stock and receivables reporting by location',
        'A simple monthly performance pack',
      ],
      representativeWork: 'Usually a channel and product margin review, then a monthly performance pack.',
      metrics: [
        {
          label: 'Focus',
          value: 'Channel margins',
        },
        {
          label: 'Cash',
          value: 'Receivables and stock',
        },
        {
          label: 'Reporting',
          value: 'By channel',
        },
      ],
    },
    {
      id: 'growing-multi-entity',
      slug: 'growing-multi-entity-businesses',
      name: 'Growing & Multi-Entity Businesses',
      title: 'Growing & Multi-Entity Businesses',
      tagline: 'One consistent set of numbers across all your companies.',
      heroDescription:
        'As a business grows it often adds companies, branches or overseas entities. Each keeps its own books in its own way, and putting together a group view takes longer every month.',
      imagePath: '/images/approach-collaboration.webp',
      imageAlt: 'A team reviewing reports around a table',
      challenges: [
        'Different charts of accounts across entities',
        'Inter-company balances that do not agree',
        'A group view that takes weeks to prepare',
        'Finance processes that have not kept up with growth',
      ],
      keyChallenges: [
        'Different charts of accounts across entities',
        'Inter-company balances that do not agree',
        'A group view that takes weeks to prepare',
        'Finance processes that have not kept up with growth',
      ],
      advisorySolutions: [
        'A common chart of accounts and reporting calendar',
        'Monthly inter-company reconciliation',
        'A combined monthly report for the group',
        'Written procedures for each entity',
      ],
      interventions: [
        'A common chart of accounts and reporting calendar',
        'Monthly inter-company reconciliation',
        'A combined monthly report for the group',
        'Written procedures for each entity',
      ],
      representativeWork: 'Usually a common chart of accounts and a monthly inter-company reconciliation.',
      metrics: [
        {
          label: 'Focus',
          value: 'Group reporting',
        },
        {
          label: 'Entities',
          value: 'Consistent books',
        },
        {
          label: 'Reporting',
          value: 'Monthly group pack',
        },
      ],
    },
  ],
  _t = [
    {
      id: 'ipo-readiness-starts-in-finance',
      slug: 'ipo-readiness-starts-in-finance',
      title: 'IPO readiness starts in finance, two years before listing',
      author: 'JDS Advisory LLP',
      role: 'Transactions',
      date: 'November 2026',
      publishedDate: 'November 2026',
      readingTime: '7 min read',
      readTime: '7 min read',
      category: 'Capital Markets',
      abstract:
        'Most listing timetables slip in finance, not in the market. Companies that start early on their numbers, controls and reporting rhythm give themselves options when the window opens.',
      summary:
        'What a finance function needs in place before a listing, and why the work starts long before the bankers are appointed.',
      sections: [
        {
          heading: 'The window opens on the market’s schedule, not yours',
          paragraphs: [
            'Promoters often treat an IPO as a transaction with a start date: appoint the bankers, draft the offer document, list. In practice the finance work sets the pace. Historical results must be restated on a consistent basis, audited and explained. Related-party dealings must be clear. The company must show it can close its books and report on a listed company’s timetable.',
            'None of this can be compressed into the few months between deciding to list and filing. Companies that start 18 to 24 months ahead can move when market conditions suit them. Companies that start late often find the window has closed by the time their numbers are ready.',
          ],
          graphic: 'ipo-timeline',
        },
        {
          heading: 'Five questions investors will ask of the numbers',
          paragraphs: [
            'Are the historical results comparable across years, or did accounting policies, group structure or one-off items change the picture? Restatement exposes these quickly, and every adjustment needs an explanation.',
            'Are transactions with promoters, group companies and related parties at arm’s length, documented and approved? This is one of the most common sources of delay.',
            'Can the company close the quarter and publish results on time, every time? A close that takes six weeks today will not meet listed-company deadlines.',
            'Are controls documented and operating, from revenue recognition to approvals and access to systems? Auditors and investors will test them.',
            'Does the business plan connect to the financial model, and does the model reconcile to the audited history? The equity story rests on it.',
          ],
          callout: 'A listing is a finance project long before it is a capital markets one.',
        },
        {
          heading: 'Where to start',
          paragraphs: [
            'Begin with an honest readiness assessment across financial reporting, controls, governance, tax, systems and the business plan. Rank the gaps by how long they take to fix, not only by how serious they are, because the long-lead items set the timetable.',
            'Then run the finance function as if it were already listed: a quarterly close to a fixed calendar, board reporting that a non-executive director could follow, and a clean, documented trail for every judgement. By the time the bankers arrive, the numbers should be the easy part.',
          ],
        },
      ],
      strategicTakeaways: [
        'Start finance readiness 18 to 24 months before the target listing date.',
        'Restated history, related-party clarity and a fast quarterly close are the usual long-lead items.',
        'Run finance as if already listed, so the numbers are not what holds the timetable back.',
      ],
    },
    {
      id: 'what-financial-due-diligence-should-tell-you',
      slug: 'what-financial-due-diligence-should-tell-you',
      title: 'What financial due diligence should tell you before you sign',
      author: 'JDS Advisory LLP',
      role: 'Transactions',
      date: 'November 2026',
      publishedDate: 'November 2026',
      readingTime: '6 min read',
      readTime: '6 min read',
      category: 'Deals',
      abstract:
        'Good due diligence is not a review of the accounts. It answers the questions that drive price and terms: what the business really earns, what it really owes, and how much cash it needs to run.',
      summary:
        'The three numbers that matter in financial due diligence, and how they feed into price and deal terms.',
      sections: [
        {
          heading: 'Three numbers drive value',
          paragraphs: [
            'Most deals are priced on a multiple of earnings, less net debt, adjusted for the working capital the business needs. Financial due diligence should test each of those three numbers, because an error in any of them moves the price directly.',
            'Audited accounts are a starting point, not an answer. They are prepared for a different purpose, and they rarely separate recurring earnings from one-off items, or show the cash the business needs at its seasonal peak.',
          ],
        },
        {
          heading: 'Quality of earnings: what the business really earns',
          paragraphs: [
            'A quality of earnings analysis starts from reported EBITDA and removes items that will not recur under new ownership: one-off income, related-party pricing that differs from market terms, owner costs run through the business, and changes in accounting estimates. It then adds run-rate effects that are already contracted.',
            'Each adjustment should be evidenced and explained, so that both sides can agree or argue about it on the facts.',
          ],
          graphic: 'earnings-bridge',
        },
        {
          heading: 'Net debt and working capital: what it owes and what it needs',
          paragraphs: [
            'Net debt in a deal is wider than borrowings. It often includes items such as overdue statutory dues, deferred payments to suppliers, customer advances and provisions that behave like debt. Each one reduces what the buyer should pay.',
            'Working capital should be measured across the year, not only at the balance sheet date, so the price reflects a normal level rather than a flattering snapshot.',
          ],
          callout: 'The findings matter only if they reach the price, the terms or the integration plan.',
        },
        {
          heading: 'Make the findings count',
          paragraphs: [
            'The output of diligence should map directly to the deal: adjustments to price, specific indemnities, conditions before completion and points for the first 100 days. A long report that does not change the deal has not done its job.',
          ],
        },
      ],
      strategicTakeaways: [
        'Test the three numbers that set the price: earnings, net debt and working capital.',
        'Every quality of earnings adjustment needs evidence, not opinion.',
        'Link each finding to price, terms or the integration plan.',
      ],
    },
    {
      id: 'when-a-virtual-cfo-makes-sense',
      slug: 'when-a-virtual-cfo-makes-sense',
      title: 'When a Virtual CFO makes sense, and what good looks like',
      author: 'JDS Advisory LLP',
      role: 'CFO advisory',
      date: 'November 2026',
      publishedDate: 'November 2026',
      readingTime: '5 min read',
      readTime: '5 min read',
      category: 'CFO Advisory',
      abstract:
        'Many mid-sized businesses need CFO judgement before they need a full-time CFO. A Virtual CFO bridges that gap, if the role is defined around decisions rather than tasks.',
      summary:
        'The signs a business needs senior finance leadership, and how to judge whether a Virtual CFO is delivering.',
      sections: [
        {
          heading: 'The signs',
          paragraphs: [
            'Revenue has grown but the finance team is still organised for a smaller business. Lenders ask for information that takes weeks to prepare. The board sees numbers late, and spends meetings debating whether they are right. Decisions on pricing, capacity or funding are made without a clear view of cash.',
            'These are not accounting problems. They are signs that the business needs senior finance judgement, and that the finance team spends most of its time processing rather than informing decisions.',
          ],
          graphic: 'finance-time',
        },
        {
          heading: 'What good looks like',
          paragraphs: [
            'A good Virtual CFO is measured by what changes for the leadership team: a reliable monthly pack on a fixed date, a rolling cash forecast the board trusts, a calm relationship with lenders and auditors, and clear analysis before major decisions.',
            'The role should be defined around those outcomes and a regular rhythm of reviews, not around a list of tasks or hours.',
          ],
          callout: 'Judge a Virtual CFO by the decisions it improves, not the reports it produces.',
        },
        {
          heading: 'Making it last',
          paragraphs: [
            'The best engagements leave something behind: a finance team that runs the close and the forecast on its own, documented processes, and a clear view of when the business is ready for a full-time CFO. Planning for that handover from the start keeps the engagement honest.',
          ],
        },
      ],
      strategicTakeaways: [
        'Look for decision symptoms, not accounting ones: late, disputed or missing numbers.',
        'Define the role around outcomes and a fixed reporting rhythm.',
        'Build the in-house team as you go, and plan the handover.',
      ],
    },
    {
      id: 'why-profit-does-not-always-become-cash',
      slug: 'why-profit-does-not-always-become-cash',
      title: 'Why profit does not always become cash',
      author: 'JDS Advisory LLP',
      role: 'Working capital',
      date: 'November 2026',
      publishedDate: 'November 2026',
      readingTime: '4 min read',
      readTime: '4 min read',
      category: 'Cash & Working Capital',
      abstract:
        'A business can report a healthy profit and still be short of cash. The gap usually sits in customers, stock and suppliers, and it can be managed.',
      summary:
        'Why growing businesses run short of cash despite good profits, and the simple routines that close the gap.',
      sections: [
        {
          heading: 'Profit and cash measure different things',
          paragraphs: [
            'Profit is recorded when a sale is made and costs are matched to it. Cash moves only when customers pay and suppliers are paid. In a growing business the two can drift a long way apart.',
            'The faster sales grow, the more cash is needed to fund the customers, stock and work in progress that come with them.',
          ],
          callout: 'Growth uses cash before it produces it.',
        },
        {
          heading: 'Where the cash usually goes',
          paragraphs: [
            'Customers: actual payment times are often longer than the agreed terms, especially when invoices are disputed or sent late.',
            'Stock: buying in bulk, slow-moving lines and stock held for future orders all tie up cash.',
            'Suppliers: when payment terms shorten or advances are required, cash leaves earlier than planned.',
          ],
        },
        {
          heading: 'Simple routines that help',
          paragraphs: [
            'Keep a rolling cash flow forecast and compare it with what actually happened each month.',
            'Review overdue customers every week and agree who follows up each one.',
            'Look at stock ageing monthly and decide what to do with slow-moving lines.',
            'Plan supplier payments against the forecast rather than as bills arrive.',
          ],
        },
      ],
      strategicTakeaways: [
        'Profit and cash can diverge sharply in a growing business.',
        'Customers, stock and suppliers are the usual places cash gets tied up.',
        'A rolling forecast and a few regular reviews make the gap visible early.',
      ],
    },
    {
      id: 'making-month-end-reporting-useful-to-management',
      slug: 'making-month-end-reporting-useful-to-management',
      title: 'Making month-end reporting useful to management',
      author: 'JDS Advisory LLP',
      role: 'Finance operations',
      date: 'November 2026',
      publishedDate: 'November 2026',
      readingTime: '4 min read',
      readTime: '4 min read',
      category: 'Reporting',
      abstract:
        'Monthly reports are only useful if they arrive in time to act on and management trusts the numbers. Both come from a well-run month-end.',
      summary:
        'How a fixed month-end timetable, regular reconciliations and a short commentary turn monthly figures into something management uses.',
      sections: [
        {
          heading: 'Set a timetable and keep to it',
          paragraphs: [
            'Agree who does what by which working day after month-end, and write it down as a checklist. A predictable date matters more than a fast one.',
          ],
          callout: 'A report that arrives on the same day every month gets read.',
        },
        {
          heading: 'Reconcile before you report',
          paragraphs: [
            'Bank, customers, suppliers, stock and other key balances should be reconciled before the report is issued. Each reconciliation should have a named owner and be reviewed by someone else.',
            'Reconciling during the month, rather than all at the end, spreads the work and catches problems sooner.',
          ],
        },
        {
          heading: 'Keep the report short',
          paragraphs: [
            'A few pages are enough: profit against budget and last year, cash and working capital, and a short commentary on what changed and why. Detail can sit in an appendix for those who want it.',
          ],
        },
      ],
      strategicTakeaways: [
        'A fixed timetable makes reports predictable.',
        'Reconciled balances make reports trustworthy.',
        'A short commentary makes reports useful.',
      ],
    },
    {
      id: 'what-your-accountant-needs-at-year-end',
      slug: 'what-your-accountant-needs-at-year-end',
      title: 'What your accountant needs from your books at year end',
      author: 'JDS Advisory LLP',
      role: 'Finance and accounting operations',
      date: 'November 2026',
      publishedDate: 'November 2026',
      readingTime: '4 min read',
      readTime: '4 min read',
      category: 'Finance operations',
      abstract:
        'Year-end goes faster, and usually costs less, when the books arrive complete and reconciled. Here is what a good year-end file contains.',
      summary:
        'A practical checklist for small businesses in the UK, the US and Australia preparing their books for the year-end accounts and tax return.',
      sections: [
        {
          heading: 'Reconciled bank and card accounts',
          paragraphs: [
            'Every bank, card and payment-platform account should agree with its statement at the year-end date, with any unexplained items listed.',
          ],
          callout: 'Most year-end queries start with an unreconciled account.',
        },
        {
          heading: 'Customer and supplier balances',
          paragraphs: [
            'Lists of amounts owed to and by the business at the year-end date, agreed to the ledgers, with old or disputed items explained.',
          ],
        },
        {
          heading: 'Schedules and supporting documents',
          paragraphs: [
            'A fixed asset list with additions and disposals, loan statements, accruals and prepayments, and a stock figure where relevant.',
            'Sales tax, VAT or GST returns for the year, reconciled to the books, so your accountant or registered agent can check them quickly.',
          ],
        },
      ],
      strategicTakeaways: [
        'Reconcile every account to its statement before year end.',
        'Agree customer and supplier balances to the ledgers.',
        'Hand over the supporting schedules in one organised file.',
      ],
    },
  ],
  C_mf = ({ icon: C_e, dark: t }) =>
    C_e ? (
      <span
        className={`inline-flex items-center justify-center w-11 h-11 rounded-full ${t ? 'bg-white/10 text-white' : 'bg-[#EEF4FC] text-[#0057C2]'}`}
        aria-hidden="true"
      >
        <C_e className="w-5 h-5" strokeWidth={1.75} />
      </span>
    ) : null,
  xl = [
    {
      city: 'Ahmedabad',
      note: 'Our team',
      start: 9.5,
      end: 18.5,
      colour: '#112B3A',
    },
    {
      city: 'London',
      note: '9–5 GMT',
      start: 14.5,
      end: 22.5,
      colour: '#0057C2',
    },
    {
      city: 'New York',
      note: '9–5 EST',
      start: 19.5,
      end: 27.5,
      colour: '#3B82C4',
    },
    {
      city: 'Sydney',
      note: '9–5 AEDT',
      start: 3.5,
      end: 11.5,
      colour: '#7AA7D9',
    },
  ],
  C_gf = () => {
    const s = (u) => 96 + (342 * (u % 24)) / 24,
      l = 'Plus Jakarta Sans, sans-serif',
      c = 26 + 34 * xl.length + 22;
    return (
      <div className="bg-white border border-[#E5E7EB] p-5 sm:p-6">
        <div className="typo-eyebrow text-[#0057C2]">Working hours, shown in India time</div>
        <svg
          viewBox={`0 0 460 ${c}`}
          className="w-full h-auto mt-3"
          role="img"
          aria-label="Business hours in Ahmedabad, London, New York and Sydney on a 24-hour clock in India time"
        >
          {[0, 6, 12, 18, 24].map((u) => (
            <g key={u}>
              <line x1={96 + (342 * u) / 24} x2={96 + (342 * u) / 24} y1={20} y2={c - 18} stroke="#EEF0F2" />
              <text
                x={96 + (342 * u) / 24}
                y={c - 4}
                textAnchor="middle"
                fontSize="10"
                fill="#4F6270"
                fontFamily={l}
              >
                {String(u % 24).padStart(2, '0')}:00
              </text>
            </g>
          ))}
          {xl.map((u, p) => {
            const m = 26 + p * 34,
              g =
                u.end > 24
                  ? [
                      [u.start, 24],
                      [0, u.end - 24],
                    ]
                  : [[u.start, u.end]];
            return (
              <g key={u.city}>
                <text x={0} y={m + 10} fontSize="12" fill="#112B3A" fontFamily={l} fontWeight={600}>
                  {u.city}
                </text>
                <text x={0} y={m + 23} fontSize="10" fill="#4F6270" fontFamily={l}>
                  {u.note}
                </text>
                <rect x={96} y={m + 4} width={342} height={14} fill="#F3F5F7" />
                {g.map(([y, v], k) => (
                  <rect x={s(y)} y={m + 4} width={(342 * (v - y)) / 24} height={14} fill={u.colour} key={k} />
                ))}
              </g>
            );
          })}
        </svg>
      </div>
    );
  },
  C_ve = ({ to: e, onNavigate: t, className: n, children: r, ariaLabel: s }) => (
    <a
      href={e}
      aria-label={s}
      onClick={(i) => {
        (i.preventDefault(), t(e));
      }}
      className={n}
    >
      {r}
    </a>
  ),
  C_bt = ({ children: e, light: t }) => (
    <div className="flex items-center gap-3">
      <span className={`w-8 h-px ${t ? 'bg-[#9CC3F5]' : 'bg-[#0057C2]'}`} />
      <span className={`typo-eyebrow ${t ? 'text-[#9CC3F5]' : 'text-[#0057C2]'}`}>{e}</span>
    </div>
  ),
  yf = [
    {
      who: 'Promoters and CEOs',
      need: 'Senior finance leadership without a full-time hire, in India or abroad: a clear view of cash, and support with lenders and growth plans.',
      link: 'CFO Advisory & Virtual CFO',
      slug: 'virtual-cfo-strategic-finance',
    },
    {
      who: 'CFOs and finance teams',
      need: 'Extra senior capacity for the close, controls, reporting and systems, working alongside the in-house team.',
      link: 'Controllership, Close & Reporting',
      slug: 'finance-operations-controls-reporting',
    },
    {
      who: 'Boards and investors',
      need: 'Payroll that is right every month, full statutory and labour law compliance, and HR that holds up to investor and acquirer due diligence.',
      link: 'HR Services',
      slug: 'hr-services',
    },
    {
      who: 'Businesses and accounting firms abroad',
      need: 'Technology-led bookkeeping, management accounts and year-end files for clients in the UK, the US and Australia.',
      link: 'F&A operations (KPO)',
      slug: 'bookkeeping-uk-us-australia',
    },
  ],
  xf = [
    {
      n: '01',
      title: 'Cash is strategy',
      text: 'Higher funding costs and tighter credit make the cash cycle a board topic. Working capital is now a lever for growth, not only for survival.',
    },
    {
      n: '02',
      title: 'The close is a competitive advantage',
      text: 'Management cannot steer on numbers that arrive late or keep changing. A fast, reliable close is the foundation for everything else finance does.',
    },
    {
      n: '03',
      title: 'Data and AI change the finance operating model',
      text: 'Automation and AI can remove much of the routine work, but only on top of clean data, clear ownership and sound controls.',
    },
  ],
  C_vf = ({ onNavigate: e }) => {
    const t = W,
      n = W.find((i) => i.id === 'global-bookkeeping'),
      [r, ...s] = _t;
    return (
      <div className="bg-white text-[#344B58]">
        <section className="relative isolate overflow-hidden bg-[#0B1F2B] text-white">
          <img
            src="/images/hero-team.webp"
            alt="A team working together around a meeting table"
            className="absolute inset-0 -z-10 w-full h-full object-cover opacity-40 hero-zoom"
            width={1920}
            height={1282}
            fetchpriority="high"
          />
          <div
            className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1F2B] via-[#0B1F2B]/85 to-[#0B1F2B]/30"
            aria-hidden="true"
          />
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 lg:pt-20 pb-14 sm:pb-20 lg:pb-20">
            <div className="max-w-3xl space-y-7">
              <C_bt light>Advisory &amp; Consultants · Ahmedabad</C_bt>
              <h1 className="typo-hero text-white text-balance">
                Advisory for the decisions that shape the business.
              </h1>
              <p className="typo-intro text-white/85 max-w-2xl">
                JDS Advisory LLP works with promoters, CEOs, boards and CFOs of mid-market and multinational
                companies on cash, funding, reporting, tax, HR and payroll, and transformation, and runs finance
                and accounting operations for clients in the UK, the US and Australia.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <C_ve
                  to="/contact"
                  onNavigate={e}
                  className="px-7 py-3.5 bg-white text-[#0B1F2B] hover:bg-[#9CC3F5] typo-btn inline-flex items-center justify-center gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F2B]"
                >
                  <span>Contact us</span>
                  <C_ee className="w-4 h-4" />
                </C_ve>
                <C_ve
                  to="/services"
                  onNavigate={e}
                  className="px-7 py-3.5 border border-white/40 text-white hover:border-white typo-btn inline-flex items-center justify-center gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Our capabilities</span>
                </C_ve>
              </div>
            </div>
            <dl className="mt-10 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/15 border border-white/15 max-w-5xl">
              {[
                ['7', 'Service lines, from Virtual CFO to HR'],
                ['8', 'HR, payroll and compliance services'],
                ['4', 'Countries served: India, UK, US, Australia'],
                ['1', 'Integrated team for finance, tax and HR'],
              ].map(([i, o]) => (
                <div className="bg-[#0B1F2B]/70 backdrop-blur-sm px-5 py-5 sm:px-6 sm:py-6" key={o}>
                  <dt className="sr-only">{o}</dt>
                  <dd className="font-serif text-[34px] sm:text-[40px] leading-none text-white">{i}</dd>
                  <dd className="typo-card-desc text-white/75 mt-2">{o}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28 self-start">
              <C_bt>Our point of view</C_bt>
              <h2 className="typo-h2 text-[#112B3A] text-balance">
                Finance now shapes strategy. Most finance functions have not kept pace.
              </h2>
              <div className="hidden lg:block overflow-hidden pt-4">
                <img
                  src="/images/approach-collaboration.webp"
                  alt="Advisors reviewing documents with a client"
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="typo-prominent text-[#344B58] mb-10">
                Boards, lenders and investors now expect finance to help steer strategy, funding and risk, not
                only to report on them. That needs a finance function that produces reliable numbers quickly
                and spends its time on judgement rather than reconciliation.
              </p>
              <ol className="divide-y divide-[#DDE3E8] border-y border-[#DDE3E8]">
                {xf.map((i) => (
                  <li className="py-7 grid grid-cols-[3rem_1fr] gap-4" key={i.n}>
                    <span className="typo-meta text-[#0057C2] pt-1">{i.n}</span>
                    <div className="space-y-2">
                      <h3 className="typo-h3 text-[#112B3A]">{i.title}</h3>
                      <p className="typo-body text-[#344B58]">{i.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
        <section className="border-t border-[#DDE3E8]">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-12">
            <div className="space-y-5 mb-10">
              <C_bt>Who we work with</C_bt>
              <h2 className="typo-h2 text-[#112B3A] max-w-3xl">
                Different people bring us in, for different reasons
              </h2>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
              {yf.map((i) => (
                <li
                  className="group border-t-2 border-[#112B3A] hover:border-[#0057C2] pt-4 space-y-2 transition-colors"
                  key={i.who}
                >
                  <h3 className="typo-card-heading text-[#112B3A]">{i.who}</h3>
                  <p className="typo-card-desc text-[#344B58]">{i.need}</p>
                  <C_ve
                    to={`/services/${i.slug}`}
                    onNavigate={e}
                    className="inline-flex items-center gap-1 min-h-[44px] typo-meta text-[#0057C2] hover:underline underline-offset-4"
                  >
                    <span>{i.link}</span>
                    <C_ee className="w-3.5 h-3.5" />
                  </C_ve>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="border-t border-[#DDE3E8]">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 overflow-hidden">
              <img
                src="/images/about-team.webp"
                alt="A team discussing a presentation in a modern office"
                loading="lazy"
                width={1600}
                height={900}
                className="w-full aspect-[16/10] object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>
            <div className="lg:col-span-6 space-y-6">
              <C_bt>The firm</C_bt>
              <h2 className="typo-h2 text-[#112B3A] text-balance">
                One team for finance, tax, compliance and HR
              </h2>
              <p className="typo-body text-[#344B58]">
                Every engagement is led by a partner. Because the same team understands your accounts, tax,
                payroll and regulatory position, nothing falls between advisors and issues are found early.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Partner-led engagements',
                  'Compliance built into every process',
                  'Confidential handling of financial and employee data',
                  'Sized for your stage, from start-up to listed group',
                ].map((i) => (
                  <li className="flex items-start gap-2.5 typo-card-desc text-[#344B58]" key={i}>
                    <Th className="w-4 h-4 text-[#0057C2] shrink-0 mt-1" aria-hidden="true" />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-4 pt-2">
                <C_ve
                  to="/about"
                  onNavigate={e}
                  className="px-6 py-3 bg-[#112B3A] text-white hover:bg-[#0057C2] typo-btn inline-flex items-center gap-2 transition-colors"
                >
                  <span>About the firm</span>
                  <C_ee className="w-4 h-4" />
                </C_ve>
                <C_ve
                  to="/services/hr-services"
                  onNavigate={e}
                  className="px-6 py-3 border border-[#112B3A] text-[#112B3A] hover:bg-[#112B3A] hover:text-white typo-btn inline-flex items-center gap-2 transition-colors"
                >
                  <span>HR Services</span>
                </C_ve>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-[#F5F3EF]">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="space-y-5 max-w-2xl">
                <C_bt>Capabilities</C_bt>
                <h2 className="typo-h2 text-[#112B3A]">What we do</h2>
              </div>
              <C_ve
                to="/services"
                onNavigate={e}
                className="typo-btn text-[#112B3A] hover:text-[#0057C2] inline-flex items-center gap-2 self-start md:self-end"
              >
                <span>All capabilities</span>
                <C_ee className="w-4 h-4" />
              </C_ve>
            </div>
            <ul className="border-t border-[#112B3A]">
              {t.map((i, o) => (
                <li className="border-b border-[#CFC9BF]" key={i.id}>
                  <C_ve
                    to={`/services/${i.slug}`}
                    onNavigate={e}
                    className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-7 md:items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057C2]"
                  >
                    <span className="md:col-span-1 typo-meta text-[#4F6270]">
                      {String(o + 1).padStart(2, '0')}
                    </span>
                    <div className="hidden md:block md:col-span-2 aspect-[4/3] overflow-hidden bg-[#E5E1D8]">
                      <Lu
                        id={i.id}
                        className="h-full transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                    </div>
                    <h3 className="md:col-span-4 typo-h3 text-[#112B3A] group-hover:text-[#0057C2] transition-colors">
                      {i.title}
                    </h3>
                    <p className="md:col-span-4 typo-body text-[#344B58]">{i.tagline}</p>
                    <C_wh
                      className="hidden md:block md:col-span-1 justify-self-end w-5 h-5 text-[#112B3A] group-hover:text-[#0057C2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </C_ve>
                </li>
              ))}
            </ul>
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline">
              <div className="lg:col-span-3 space-y-1">
                <div className="typo-eyebrow text-[#0057C2]">How we engage</div>
                <C_ve
                  to="/approach"
                  onNavigate={e}
                  className="typo-meta text-[#112B3A] underline underline-offset-4 hover:text-[#0057C2]"
                >
                  Our approach
                </C_ve>
              </div>
              <ol className="lg:col-span-9 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-5">
                {[
                  ['Understand', 'Diagnose the finance function'],
                  ['Prioritise', 'Agree the few changes that matter'],
                  ['Implement', 'Do the work with your team'],
                  ['Embed', 'Hand over, documented'],
                ].map(([i, o], l) => (
                  <li className="border-t border-[#112B3A] pt-3" key={i}>
                    <div className="typo-meta text-[#4F6270]">{String(l + 1).padStart(2, '0')}</div>
                    <div className="typo-card-heading text-[#112B3A]">{i}</div>
                    <div className="typo-card-desc text-[#344B58]">{o}</div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
        {r && (
          <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="mb-10">
              <C_bt>Insights</C_bt>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <C_ve
                to={`/insights/${r.slug}`}
                onNavigate={e}
                className="group lg:col-span-7 block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057C2]"
              >
                <div className="relative isolate overflow-hidden bg-[#112B3A] text-white p-8 sm:p-12 min-h-[320px] h-full flex flex-col justify-between">
                  <img
                    src="/images/glass-building.webp"
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="absolute inset-0 -z-10 w-full h-full object-cover opacity-25 transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0B1F2B] via-[#112B3A]/80 to-[#112B3A]/40"
                    aria-hidden="true"
                  />
                  <span className="typo-eyebrow text-[#9CC3F5]">{r.category}</span>
                  <div className="space-y-4 mt-10">
                    <h3 className="typo-h2 text-white group-hover:underline decoration-1 underline-offset-8">
                      {r.title}
                    </h3>
                    <p className="typo-body text-white/80 max-w-xl">{r.abstract}</p>
                    <span className="typo-btn inline-flex items-center gap-2 text-white pt-2">
                      {'Read the article '}
                      <C_ee className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </C_ve>
              <ul className="lg:col-span-5 divide-y divide-[#DDE3E8] border-y border-[#DDE3E8] self-start w-full">
                {s.slice(0, 3).map((i) => (
                  <li key={i.id}>
                    <C_ve
                      to={`/insights/${i.slug}`}
                      onNavigate={e}
                      className="group block py-7 space-y-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057C2]"
                    >
                      <span className="typo-eyebrow text-[#0057C2]">{i.category}</span>
                      <h3 className="typo-h3 text-[#112B3A] group-hover:text-[#0057C2] transition-colors">
                        {i.title}
                      </h3>
                      <p className="typo-card-desc text-[#4F6270]">{i.readTime || i.readingTime}</p>
                    </C_ve>
                  </li>
                ))}
                <li>
                  <C_ve
                    to="/insights"
                    onNavigate={e}
                    className="typo-btn text-[#112B3A] hover:text-[#0057C2] inline-flex items-center gap-2 py-6"
                  >
                    <span>All insights</span>
                    <C_ee className="w-4 h-4" />
                  </C_ve>
                </li>
              </ul>
            </div>
          </section>
        )}
        <section className="border-t border-[#DDE3E8]">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="space-y-5 max-w-2xl">
                <C_bt>Industries</C_bt>
                <h2 className="typo-h2 text-[#112B3A]">
                  Each sector has its own cash cycle and its own reporting demands
                </h2>
              </div>
              <C_ve
                to="/industries"
                onNavigate={e}
                className="typo-btn text-[#112B3A] hover:text-[#0057C2] inline-flex items-center gap-2 self-start md:self-end"
              >
                <span>All industries</span>
                <C_ee className="w-4 h-4" />
              </C_ve>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {or.map((i) => (
                <C_ve
                  to={`/industries/${i.slug}`}
                  onNavigate={e}
                  className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057C2]"
                  key={i.id}
                >
                  <div className="aspect-[4/5] overflow-hidden bg-[#E9EEF2]">
                    <img
                      src={i.imagePath || ''}
                      alt={i.imageAlt || ''}
                      className="w-full h-full object-cover grayscale-[35%] group-hover:grayscale-0 group-hover:scale-[1.03] transition duration-500"
                      loading="lazy"
                      width={400}
                      height={500}
                    />
                  </div>
                  <h3 className="typo-card-heading text-[#112B3A] mt-4 group-hover:text-[#0057C2] transition-colors">
                    {i.title}
                  </h3>
                </C_ve>
              ))}
            </div>
          </div>
        </section>
        {n && (
          <section className="bg-[#F6F8FA] border-y border-[#E5E7EB]">
            <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <C_bt>Technology-led KPO</C_bt>
                <h2 className="typo-h2 text-[#112B3A]">
                  IT-driven accounting operations for the UK, the US and Australia
                </h2>
                <p className="typo-prominent text-[#344B58]">
                  Automation, cloud software and dashboards handle routine processing, and our accountants
                  review the work every month. We deliver reconciliations, management accounts and year-end
                  files in your own systems, for international businesses and for accounting firms that need
                  reliable additional capacity.
                </p>
                <C_ve
                  to={`/services/${n.slug}`}
                  onNavigate={e}
                  className="typo-btn text-[#112B3A] hover:text-[#0057C2] inline-flex items-center gap-2"
                >
                  <span>How it works</span>
                  <C_ee className="w-4 h-4" />
                </C_ve>
              </div>
              <div className="lg:col-span-6">
                <C_gf />
              </div>
            </div>
          </section>
        )}
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-t border-[#112B3A] pt-12">
            <div className="lg:col-span-8 space-y-4">
              <h2 className="typo-h2 text-[#112B3A] text-balance">Get in touch</h2>
              <p className="typo-prominent text-[#344B58]">
                For enquiries about our services, write to us or call our office.
              </p>
              <a
                href="mailto:info@jdsadvisoryllp.com"
                className="inline-flex items-center min-h-[44px] typo-btn text-[#0057C2] hover:underline"
              >
                info@jdsadvisoryllp.com
              </a>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <C_ve
                to="/contact"
                onNavigate={e}
                className="px-8 py-4 bg-[#112B3A] hover:bg-[#0057C2] text-white typo-btn transition-colors inline-flex items-center justify-center gap-2 min-h-[48px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057C2] focus-visible:ring-offset-2"
              >
                <span>Contact us</span>
                <C_ee className="w-4 h-4" />
              </C_ve>
            </div>
          </div>
        </section>
      </div>
    );
  },
  wf = {
    'virtual-cfo': {
      src: '/images/cap-virtual-cfo.webp',
      alt: 'A finance lead presenting figures to colleagues in a meeting room',
    },
    'global-bookkeeping': {
      src: '/images/cap-global-bookkeeping.webp',
      alt: 'An accountant working on a laptop showing financial charts',
    },
    'working-capital-treasury': {
      src: '/images/cap-working-capital-treasury.webp',
      alt: 'Glass office towers seen from street level',
    },
    'finance-operations': {
      src: '/images/cap-finance-operations.webp',
      alt: 'A professional reviewing financial reports with a calculator',
    },
    'finance-transformation': {
      src: '/images/cap-finance-transformation.webp',
      alt: 'Analytics dashboards on a laptop screen',
    },
    'hr-services': {
      src: '/images/hr-services.webp',
      alt: 'An HR professional in conversation with a colleague at a desk',
    },
    'tax-regulatory': {
      src: '/images/cap-tax-regulatory.webp',
      alt: 'A calculator and printed reports on a desk',
    },
  },
  Lu = ({ id: e, className: t = '', eager: n }) => {
    const r = wf[e];
    return r ? (
      <img
        src={r.src}
        alt={r.alt}
        width={1600}
        height={900}
        loading={n ? 'eager' : 'lazy'}
        className={`w-full object-cover ${t}`}
      />
    ) : null;
  },
  kf = {
    'Virtual CFO': bh,
    'Budgeting, Forecasting and MIS': gl,
    'Board, Investor and Lender Reporting': ef,
    'Compliance Diagnostics': C_fa,
    'Regulatory Compliances': Vh,
    'Payroll Administration': _u,
    'Accounting and Bookkeeping': Nh,
    'Management Reporting': Bh,
    'Payroll Processing': cf,
    'Indirect Tax Workpapers': ml,
    'Year-end and Tax Return Preparation': Ah,
    'Audit Support': zh,
    'Working Capital Management': tf,
    'Cash Flow Forecasting': gl,
    'Banking and Debt Advisory': Ch,
    'Debt Fund Raising': jh,
    'Covenant Monitoring and Lender Reporting': Mh,
    'Foreign Exchange and Treasury Policy': fl,
    'Financial Reporting under Ind AS and IFRS': Ru,
    'Accounting Advisory': rf,
    'Month-end Close and Consolidation': Ph,
    'Pre-Audit Support': Gh,
    'Internal Audit and Internal Control Reviews': C_fa,
    'Statutory and Special Purpose Audits': kh,
    'ERP Selection and Implementation Support': sf,
    'Business Process Re-engineering': uf,
    'IT and ERP Controls Review': C_eo,
    'Reporting Automation and Dashboards': Qh,
    'Automation and AI in Finance': Dh,
    'Enterprise Risk Management': lf,
    'HR Policies, Handbook and Structure': Nh,
    'Payroll Processing and Salary Structuring': cf,
    'Statutory and Labour Law Compliance': Lh,
    'Recruitment and Onboarding Support': _u,
    'Performance and Compensation Management': gl,
    'HR Audit and Due Diligence': zh,
    'POSH Compliance': C_fa,
    'HR Technology and Outsourced HR Desk': Qh,
    'Tax Planning and Advisory': qh,
    'Cross-Border Taxation': fl,
    'Transfer Pricing': vh,
    'Indirect Taxation (GST)': ml,
    'Expatriate and HNI Taxation': Zh,
    'Tax Audit and Compliance': Lh,
    'Representation and Dispute Resolution': Oh,
    'Corporate and Regulatory Advisory': Sh,
    'Secretarial Compliances': Yh,
  },
  C_zu = ({ s: e, headingLevel: t = 'h2', cols: n = 'md:grid-cols-2 lg:grid-cols-3' }) => {
    const r =
        e.subServices && e.subServices.length
          ? e.subServices
          : (e.scope || e.institutionalPillars || []).map((i) => ({
              name: i,
              description: '',
            })),
      C_s = t;
    return (
      <div className="space-y-6" data-testid="sub-services">
        <C_s className="typo-h3 text-[#112B3A]">Our services</C_s>
        <ul className={`grid grid-cols-1 ${n} gap-x-10 gap-y-7`}>
          {r.map((i) => (
            <li
              className="border-t-2 border-[#112B3A] pt-4 flex gap-4"
              data-testid="sub-service"
              key={i.name}
            >
              {(() => {
                const C_o = kf[i.name] || Rh;
                return (
                  <span
                    className="shrink-0 w-10 h-10 bg-[#EAF2FC] text-[#0057C2] flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <C_o className="w-5 h-5" />
                  </span>
                );
              })()}
              <div className="space-y-1">
                <h4 className="typo-card-heading text-[#112B3A]">{i.name}</h4>
                {i.description && <p className="typo-card-desc text-[#4F6270]">{i.description}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  },
  Ou = ({ s: e, headingLevel: t = 'h2' }) => {
    if (!e.software || !e.software.length) return null;
    const C_n = t;
    return (
      <div className="space-y-6" data-testid="software">
        <div className="space-y-2">
          <C_n className="typo-h3 text-[#112B3A]">Software expertise</C_n>
          <p className="typo-card-desc text-[#344B58] max-w-3xl">
            Our professionals are trained on the accounting platforms most used in the UK, the US and
            Australia, and work in the client's own systems.
          </p>
        </div>
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-4">
          {e.software.map((r) => (
            <li className="border-t-2 border-[#112B3A] pt-3 typo-card-heading text-[#112B3A]" key={r}>
              {r}
            </li>
          ))}
        </ul>
        <p className="typo-helper text-[#4F6270]">
          Product names are trademarks of their owners. Listing them does not imply any affiliation or
          certification.
        </p>
      </div>
    );
  },
  Wu = ({ s: e, headingLevel: t = 'h3' }) => {
    const C_n = t;
    return (
      <ol
        className={`grid grid-cols-1 gap-6 ${e.phases.length === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'}`}
        data-testid="phase-steps"
      >
        {e.phases.map((r, s) => (
          <li className="relative bg-[#F6F8FA] p-5 space-y-3" key={r.name}>
            <div className="flex items-center gap-3">
              <span
                className="w-8 h-8 rounded-full bg-[#112B3A] text-white typo-meta flex items-center justify-center"
                aria-hidden="true"
              >
                {s + 1}
              </span>
              <span className="typo-meta text-[#4F6270]">{r.timeline}</span>
            </div>
            <C_n className="typo-card-heading text-[#112B3A]">{r.name}</C_n>
            <p className="typo-card-desc text-[#344B58]">{r.summary}</p>
            <ul className="flex flex-wrap gap-1.5">
              {r.activities.map((i) => (
                <li className="typo-helper text-[#344B58] bg-white border border-[#E5E7EB] px-2 py-1" key={i}>
                  {i}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    );
  },
  C_jf = ({ onNavigate: e, selectedTab: t }) => {
    const [n, r] = D.useState(() => {
      if (t) {
        const u = W.find((p) => p.slug === t || p.id === t);
        if (u) return u.id;
      }
      return W[0].id;
    });
    D.useEffect(() => {
      if (t) {
        const u = W.find((p) => p.slug === t || p.id === t);
        u && u.id !== n && r(u.id);
      }
    }, [t, n]);
    const s = (u) => {
        (r(u.id), e(`/services?tab=${u.slug}`));
      },
      i = (u, p) => {
        let m = p;
        if (u.key === 'ArrowRight') (u.preventDefault(), (m = (p + 1) % W.length));
        else if (u.key === 'ArrowLeft') (u.preventDefault(), (m = (p - 1 + W.length) % W.length));
        else if (u.key === 'Home') (u.preventDefault(), (m = 0));
        else if (u.key === 'End') (u.preventDefault(), (m = W.length - 1));
        else return;
        s(W[m]);
        const g = document.getElementById(`tab-${W[m].id}`);
        g && g.focus();
      },
      o = W.find((u) => u.id === n) || W[0],
      l = W.findIndex((u) => u.id === o.id),
      c = D.useRef(null);
    return (
      D.useEffect(() => {
        const u = c.current,
          p = document.getElementById(`tab-${o.id}`);
        u &&
          p &&
          u.scrollWidth > u.clientWidth &&
          (u.scrollLeft = Math.max(0, p.offsetLeft - u.offsetLeft - 16));
      }, [o.id]),
      (
        <div className="bg-white font-sans text-[#344B58]">
          <section className="relative isolate overflow-hidden bg-[#0B1F2B] text-white">
            <img
              src="/images/hero-boardroom.jpg"
              alt="A boardroom table set for a meeting"
              className="absolute inset-0 -z-10 w-full h-full object-cover opacity-30 hero-zoom"
            />
            <div
              className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1F2B] via-[#0B1F2B]/90 to-[#0B1F2B]/60"
              aria-hidden="true"
            />
            <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-10 sm:pb-12">
              <div className="max-w-3xl space-y-5">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-px bg-[#9CC3F5]" />
                  <span className="typo-eyebrow text-[#9CC3F5]">What we do</span>
                </div>
                <h1 className="typo-h1 text-white typo-width-h1">Capabilities</h1>
                <p className="typo-intro text-white/80 typo-width-intro">
                  Seven capabilities for promoters, boards and finance leaders of mid-market and multinational
                  companies in India and abroad, including technology-led finance and accounting operations
                  for clients in the UK, the US and Australia.
                </p>
              </div>
            </div>
          </section>
          <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
              <div className="lg:col-span-4">
                <div
                  ref={c}
                  role="tablist"
                  aria-label="Services"
                  aria-orientation="vertical"
                  className="flex lg:flex-col overflow-x-auto lg:overflow-visible gap-1 border-b lg:border-b-0 lg:border-l border-[#E5E7EB] pb-2 lg:pb-0 lg:sticky lg:top-28 scrollbar-none"
                >
                  {W.map((u, p) => {
                    const m = u.id === n;
                    return (
                      <button
                        role="tab"
                        aria-selected={m}
                        id={`tab-${u.id}`}
                        aria-controls={`panel-${u.id}`}
                        onClick={() => s(u)}
                        onKeyDown={(g) => i(g, p)}
                        tabIndex={m ? 0 : -1}
                        className={`text-left shrink-0 lg:shrink px-4 py-3 lg:-ml-px border-b-2 lg:border-b-0 lg:border-l-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057C2] ${m ? 'border-[#0057C2] text-[#112B3A] bg-[#EEF4FC]' : 'border-transparent text-[#4F6270] hover:text-[#112B3A] hover:bg-[#F6F8FA]'}`}
                        key={u.id}
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="typo-meta text-[#0057C2] tabular-nums">0{p + 1}</span>
                          <span
                            className={`typo-btn whitespace-nowrap lg:whitespace-normal ${m ? 'font-semibold' : ''}`}
                          >
                            {u.title}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div
                role="tabpanel"
                id={`panel-${o.id}`}
                aria-labelledby={`tab-${o.id}`}
                className="lg:col-span-8 space-y-10"
              >
                <div className="space-y-5">
                  <Lu id={o.id} className="aspect-[21/9]" eager />
                  <div className="typo-eyebrow text-[#0057C2]">
                    {String(l + 1).padStart(2, '0')}
                    {' · '}
                    {o.badge}
                  </div>
                  <h2 className="typo-h2 text-[#112B3A]">{o.title}</h2>
                  <p className="font-serif text-[22px] sm:text-[26px] leading-snug text-[#112B3A]">
                    {o.tagline}
                  </p>
                  <p className="typo-body text-[#344B58] max-w-2xl">{o.summary}</p>
                  <a
                    href={`/services/${o.slug}`}
                    onClick={(u) => {
                      (u.preventDefault(), e(`/services/${o.slug}`));
                    }}
                    className="inline-flex items-center gap-2 typo-btn text-[#0057C2] hover:underline underline-offset-4 min-h-[44px]"
                  >
                    <span>Full capability page</span>
                    <C_ee className="w-4 h-4" />
                  </a>
                </div>
                <dl className="grid grid-cols-1 sm:grid-cols-3 border-y border-[#E5E7EB] divide-y sm:divide-y-0 sm:divide-x divide-[#E5E7EB]">
                  {o.metrics.map((u, p) => (
                    <div className="py-5 sm:px-5 first:sm:pl-0" key={p}>
                      <dt className="typo-meta text-[#4F6270]">{u.label}</dt>
                      <dd className="typo-card-heading text-[#112B3A] mt-1">{u.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="border-l-2 border-[#0057C2] pl-6 space-y-2">
                  <div className="typo-eyebrow text-[#0057C2]">The issue</div>
                  <p className="typo-prominent text-[#112B3A]">{o.problemSolved}</p>
                </div>
                <C_zu s={o} headingLevel="h3" cols="md:grid-cols-2" />
                <Ou s={o} headingLevel="h3" />
                <div className="space-y-4">
                  <h3 className="typo-h3 text-[#112B3A]">What changes</h3>
                  <ul className="divide-y divide-[#E5E7EB] border-t border-[#E5E7EB]">
                    {(o.outcomes || o.institutionalPillars.slice(0, 3)).map((u, p) => (
                      <li className="py-3 typo-card-desc text-[#344B58]" key={p}>
                        {u}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-5">
                  <h3 className="typo-h3 text-[#112B3A]">What you receive</h3>
                  <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
                    {o.deliverables.map((u, p) => (
                      <li className="border-t-2 border-[#112B3A] pt-4 space-y-1.5" key={p}>
                        <h4 className="typo-card-heading text-[#112B3A]">{u.title}</h4>
                        <p className="typo-card-desc text-[#344B58]">{u.description}</p>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="space-y-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="typo-h3 text-[#112B3A]">How the work runs</h3>
                    <span className="typo-meta text-[#4F6270]">Typical phases</span>
                  </div>
                  <Wu s={o} headingLevel="h4" />
                </div>
                <div className="bg-[#F5F3EF] p-6 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div className="space-y-2 max-w-xl">
                    <span className="typo-eyebrow text-[#112B3A] block">Suited to</span>
                    <ul className="list-disc pl-5 space-y-1 typo-card-desc text-[#344B58]">
                      {o.idealFor.map((u, p) => (
                        <li key={p}>{u}</li>
                      ))}
                    </ul>
                  </div>
                  <button
                    onClick={() => e('/contact')}
                    className="px-6 py-3.5 typo-btn bg-[#112B3A] hover:bg-[#0057C2] text-white transition-colors inline-flex items-center justify-center gap-2 shrink-0"
                  >
                    <span>Contact us</span>
                    <C_ee className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>
          <section className="border-t border-[#E5E7EB] bg-[#F6F8FA]">
            <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-4 space-y-3">
                <span className="typo-eyebrow text-[#0057C2]">Engagement models</span>
                <h2 className="typo-h2 text-[#112B3A]">How we engage</h2>
                <p className="typo-body text-[#344B58]">
                  Scope, timing and fees are agreed in writing before work starts, in one of three forms.
                </p>
              </div>
              <ol className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  [
                    'Diagnostic',
                    'A short, fixed-fee review of cash, close, reporting and controls, ending with a written view of priorities and a plan.',
                  ],
                  [
                    'Retainer',
                    'Ongoing senior CFO support: board and lender reporting, the cash forecast, and a seat in management meetings.',
                  ],
                  [
                    'Defined project',
                    'A scoped piece of work with milestones, such as a system implementation, a close redesign or readiness for a capital raise.',
                  ],
                ].map(([u, p], m) => (
                  <li className="border-t-2 border-[#112B3A] pt-4 space-y-2" key={u}>
                    <div className="typo-meta text-[#0057C2]">0{m + 1}</div>
                    <h3 className="typo-card-heading text-[#112B3A]">{u}</h3>
                    <p className="typo-card-desc text-[#344B58]">{p}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </div>
      )
    );
  },
  Nf = ({ onNavigate: e, selectedSectorSlug: t }) => {
    D.useEffect(() => {
      const r = t || (typeof window < 'u' ? window.location.hash.replace('#', '') : '');
      if (r) {
        const s = document.getElementById(r);
        s &&
          setTimeout(() => {
            s.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            });
          }, 100);
      }
    }, [t]);
    const n = (r) => {
      switch (r) {
        case 'infra-epc':
          return <C_pf className="w-5 h-5 text-[#0057C2]" />;
        case 'manufacturing-engineering':
          return <C__h className="w-5 h-5 text-[#0057C2]" />;
        case 'pharma-life-sciences':
          return <Jh className="w-5 h-5 text-[#0057C2]" />;
        case 'consumer-distribution':
          return <C_of className="w-5 h-5 text-[#0057C2]" />;
        default:
          return <Hh className="w-5 h-5 text-[#0057C2]" />;
      }
    };
    return (
      <div className="space-y-14 pb-16 bg-white font-sans text-[#344B58]">
        <section className="relative isolate overflow-hidden bg-[#0B1F2B] text-white">
          <img
            src="/images/sector-manufacturing.webp"
            alt="A factory floor with production machinery"
            className="absolute inset-0 -z-10 w-full h-full object-cover opacity-30 hero-zoom"
          />
          <div
            className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1F2B] via-[#0B1F2B]/90 to-[#0B1F2B]/60"
            aria-hidden="true"
          />
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-10 sm:pb-12">
            <div className="max-w-3xl space-y-4">
              <div className="flex items-center gap-2 typo-gap-eyebrow">
                <span className="w-8 h-px bg-[#9CC3F5]" />
                <span className="typo-eyebrow text-[#9CC3F5]">Industries</span>
              </div>
              <h1 className="typo-h1 text-white typo-width-h1">Industries we work with</h1>
              <p className="typo-intro text-white/80 typo-width-intro">
                Each industry has its own cash cycle, cost structure and reporting demands. We bring that
                context to every engagement.
              </p>
            </div>
          </div>
        </section>
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {or.map((r, s) => (
            <article
              id={r.slug}
              className="bg-white border border-[#E5E7EB] shadow-sm p-6 sm:p-10 lg:p-12 hover:border-[#0057C2] transition-all space-y-8 scroll-mt-24"
              key={r.id}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#E5E7EB] pb-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#F8F9FA] border border-[#E5E7EB] flex items-center justify-center shrink-0 mt-1">
                    {n(r.id)}
                  </div>
                  <div>
                    <div className="typo-eyebrow text-[#0057C2]">Industry 0{s + 1}</div>
                    <h2 className="typo-h2 text-[#112B3A] mt-1">{r.name}</h2>
                    <p className="typo-intro text-[#344B58] mt-1">{r.tagline}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  {r.metrics.map((i, o) => (
                    <div className="bg-[#F8F9FA] px-4 py-2 border border-[#E5E7EB]" key={o}>
                      <div className="typo-eyebrow text-[#4F6270]">{i.label}</div>
                      <div className="typo-card-heading text-[#112B3A] mt-0.5">{i.value}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 overflow-hidden border border-[#E5E7EB] bg-[#F8F9FA]">
                  <img
                    src={r.imagePath || `/images/sector-${r.id}.webp`}
                    alt={r.imageAlt || ''}
                    className="w-full h-56 sm:h-72 object-cover transition-transform hover:scale-105 duration-500"
                    loading="lazy"
                    width={600}
                    height={380}
                  />
                </div>
                <div className="lg:col-span-7 space-y-4">
                  <h3 className="typo-h3 text-[#112B3A]">What we often see</h3>
                  <p className="typo-body text-[#344B58]">{r.heroDescription || r.tagline}</p>
                  <div className="p-4 bg-[#F8F9FA] border-l-2 border-[#0057C2] border-y border-r border-[#E5E7EB]">
                    <span className="typo-eyebrow text-[#4F6270] block">Where we usually start</span>
                    <p className="typo-card-desc text-[#112B3A] font-medium mt-1">{r.representativeWork}</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4 p-6 sm:p-8 bg-[#F8F9FA] border border-[#E5E7EB]">
                  <h4 className="typo-eyebrow text-rose-900 flex items-center gap-2">
                    <span>Common challenges</span>
                  </h4>
                  <ul className="space-y-3 typo-card-desc text-[#344B58]">
                    {(r.keyChallenges || r.challenges).map((i, o) => (
                      <li className="flex items-start gap-2.5" key={o}>
                        <span className="text-rose-600 font-bold shrink-0 mt-0.5">✕</span>
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-4 p-6 sm:p-8 bg-[#112B3A] text-white border border-[#1E293B]">
                  <h4 className="typo-eyebrow text-white flex items-center gap-2">
                    <span>How we help</span>
                  </h4>
                  <ul className="space-y-3 typo-card-desc text-white">
                    {(r.interventions || r.advisorySolutions).map((i, o) => (
                      <li className="flex items-start gap-2.5" key={o}>
                        <Th className="w-4 h-4 text-[#0057C2] shrink-0 mt-0.5" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => e('/contact')}
                  className="typo-btn text-[#0057C2] hover:text-[#112B3A] inline-flex items-center gap-2 transition-colors"
                >
                  <span>
                    {'Discuss '}
                    {r.name}
                    {' advisory'}
                  </span>
                  <C_ee className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </section>
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#112B3A] border border-[#1E293B] p-8 sm:p-14 text-white flex flex-col sm:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <h3 className="typo-h2 text-white">Facing something similar in your business?</h3>
              <p className="typo-intro text-white">
                Tell us about your business and we will suggest a sensible first step.
              </p>
            </div>
            <button
              onClick={() => e('/contact')}
              className="px-8 py-4 bg-[#0057C2] hover:bg-[#112B3A] text-white typo-btn shadow-md transition-colors shrink-0 flex items-center gap-2 border border-[#0057C2]"
            >
              <span>Contact us</span>
              <C_ee className="w-4 h-4 text-white" />
            </button>
          </div>
        </section>
      </div>
    );
  },
  bf = [
    {
      n: '01',
      name: 'Understand',
      when: 'First 2–3 weeks',
      text: 'We read the books, the bank arrangements and the current reports, and talk to the people who run them. We agree what is working and what is not.',
      deliverable: 'A short written note of findings and priorities',
    },
    {
      n: '02',
      name: 'Prioritise',
      when: 'Next 2–3 weeks',
      text: 'We agree with you the few changes that matter most, who owns each one and by when, and what the monthly reporting should look like.',
      deliverable: 'An agreed plan and reporting calendar',
    },
    {
      n: '03',
      name: 'Implement',
      when: 'Usually 1–3 months',
      text: 'We work alongside your team to put the changes in place: the month-end timetable, the cash flow forecast, the reports and the controls.',
      deliverable: 'The first full month-end on the new basis',
    },
    {
      n: '04',
      name: 'Embed',
      when: 'Ongoing, if useful',
      text: 'Monthly Virtual CFO support for as long as it adds value, with procedures written down so the team can run them without us.',
      deliverable: 'Regular reviews and a written procedures file',
    },
  ],
  Cf = [
    {
      name: 'Set up',
      text: 'We agree the scope, get read access to your software and bank feeds, and confirm the chart of accounts.',
    },
    {
      name: 'Catch up',
      text: 'If the books are behind, we bring them up to date and reconcile them before the monthly cycle starts.',
    },
    {
      name: 'Run',
      text: 'Each month we reconcile, prepare management accounts and keep the year-end file ready for your accountant.',
    },
  ],
  Sf = [
    {
      icon: _u,
      title: 'Senior people involved',
      text: 'An experienced finance professional leads each engagement and reviews what we deliver.',
    },
    {
      icon: Ru,
      title: 'Agreed in writing',
      text: 'Scope, timing and fees are set out in an engagement letter before any work starts.',
    },
    {
      icon: C_eo,
      title: 'Confidential by default',
      text: 'We use your information only for the engagement and share it only with the people you approve.',
    },
  ],
  Ef = ({ onNavigate: e }) => (
    <div className="bg-white font-sans text-[#344B58]">
      <section className="relative isolate overflow-hidden bg-[#0B1F2B] text-white">
        <img
          src="/images/approach-collaboration.webp"
          alt="Advisors reviewing documents with a client"
          className="absolute inset-0 -z-10 w-full h-full object-cover opacity-30 hero-zoom"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1F2B] via-[#0B1F2B]/90 to-[#0B1F2B]/60"
          aria-hidden="true"
        />
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-10 sm:pb-12">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2 typo-gap-eyebrow">
              <span className="w-8 h-px bg-[#9CC3F5]" />
              <span className="typo-eyebrow text-[#9CC3F5]">Our approach</span>
            </div>
            <h1 className="typo-h1 text-white typo-width-h1">How an engagement runs</h1>
            <p className="typo-intro text-white/80 typo-width-intro">
              Practical work alongside your team, in clear stages, with something useful delivered at each
              one.
            </p>
          </div>
        </div>
      </section>
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="typo-h2 text-[#112B3A] typo-width-h2">Hands-on, not just advice</h2>
            <p className="typo-prominent text-[#112B3A]">
              A report on its own rarely changes much. What helps is someone who sits with the team, fixes the
              process and stays until it runs smoothly.
            </p>
            <p className="typo-body text-[#344B58]">
              So we do the work with your people: the reconciliations, the forecast, the monthly pack and the
              conversations with your bankers and auditors. Then we write down how it is done, so the team can
              keep it going.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden border border-[#E5E7EB] bg-[#F8F9FA] shadow-sm">
              <img
                src="/images/approach-collaboration.webp"
                alt="A finance team reviewing reports together at a meeting table"
                className="w-full h-full object-cover aspect-[4/3] sm:aspect-[16/10]"
                loading="lazy"
                width={800}
                height={500}
              />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#F6F8FA] py-12 sm:py-12 border-y border-[#E5E7EB]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="typo-eyebrow text-[#0057C2]">Virtual CFO and advisory work</span>
            <h2 className="typo-h2 text-[#112B3A] typo-width-h2">Four stages, at your pace</h2>
            <p className="typo-prominent text-[#344B58] typo-width-intro">
              Timings are typical, not fixed. Smaller engagements move faster, and you can stop after any
              stage.
            </p>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bf.map((t) => (
              <li
                className="bg-white p-6 sm:p-7 border border-[#E5E7EB] flex flex-col justify-between gap-5"
                key={t.n}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between typo-meta">
                    <span className="typo-eyebrow text-[#0057C2]">
                      {'Stage '}
                      {t.n}
                    </span>
                    <span className="text-[#4F6270]">{t.when}</span>
                  </div>
                  <h3 className="typo-card-heading text-[#112B3A]">{t.name}</h3>
                  <p className="typo-card-desc text-[#344B58]">{t.text}</p>
                </div>
                <div className="typo-meta text-[#112B3A] bg-[#F6F8FA] p-3 border border-[#E5E7EB]">
                  <span className="text-[#4F6270]">{'You receive: '}</span>
                  {t.deliverable}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-3">
            <span className="typo-eyebrow text-[#0057C2]">Bookkeeping for the UK, the US and Australia</span>
            <h2 className="typo-h2 text-[#112B3A] typo-width-h2">Set up, catch up, run</h2>
            <p className="typo-prominent text-[#344B58]">
              Bookkeeping clients follow a simpler path. Tax returns stay with your accountant or registered
              agent; we prepare what they need.
            </p>
          </div>
          <ol className="lg:col-span-7 space-y-4">
            {Cf.map((t, n) => (
              <li className="flex gap-5 border border-[#E5E7EB] p-6" key={t.name}>
                <span className="shrink-0 w-10 h-10 rounded-full bg-[#112B3A] text-white flex items-center justify-center typo-value">
                  {n + 1}
                </span>
                <div className="space-y-1">
                  <h3 className="typo-card-heading text-[#112B3A]">{t.name}</h3>
                  <p className="typo-card-desc text-[#344B58]">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <h2 className="typo-h3 text-[#112B3A] mb-8">How we work with every client</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Sf.map((t) => (
            <div className="flex gap-4 border border-[#E5E7EB] p-6" key={t.title}>
              <C_mf icon={t.icon} />
              <div className="space-y-1">
                <h3 className="typo-card-heading text-[#112B3A]">{t.title}</h3>
                <p className="typo-card-desc text-[#344B58]">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20">
        <div className="bg-[#112B3A] p-8 sm:p-12 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="typo-h3 text-white">Not sure where to start?</h2>
            <p className="typo-body text-white/80">
              Tell us what is going on and we will suggest a sensible first step.
            </p>
          </div>
          <a
            href="/contact"
            onClick={(t) => {
              (t.preventDefault(), e('/contact'));
            }}
            className="px-7 py-3.5 bg-[#0057C2] hover:bg-white hover:text-[#112B3A] text-white typo-btn transition-colors shrink-0 inline-flex items-center gap-2 self-start md:self-auto focus:outline-none focus:ring-2 focus:ring-white"
          >
            <span>Contact us</span>
            <C_ee className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  ),
  ke = '#112B3A',
  ma = '#0057C2',
  ga = '#9CC3F5',
  Af = '#DDE3E8',
  to = '#4F6270',
  C_no = ({ n: e, title: t, note: n, children: r }) => (
    <figure className="border-t-2 border-[#112B3A] pt-4 space-y-4" data-testid="exhibit">
      <figcaption className="space-y-1">
        <div className="typo-eyebrow text-[#0057C2]">{e ? `Exhibit ${e}` : 'Exhibit'}</div>
        <div className="typo-card-heading text-[#112B3A]">{t}</div>
      </figcaption>
      <div className="w-full overflow-hidden">{r}</div>
      <p className="typo-meta text-[#4F6270]">{n}</p>
    </figure>
  ),
  Pf = ({ n: e }) => {
    const t = [
        ['Historical financials and restatement', -24, -9, ke],
        ['Reporting timetable and quarterly close', -20, -3, ke],
        ['Controls, policies and governance', -18, -2, ma],
        ['Tax and legal clean-up', -22, -10, ma],
        ['Systems and data', -24, -12, ga],
        ['Business plan, model and equity story', -12, 0, ga],
        ['Diligence and offer document support', -8, 0, ke],
      ],
      n = 720,
      r = 250,
      s = 20,
      i = 34,
      o = 34,
      l = (u) => r + ((u + 24) / 24) * (n - r - s),
      c = i + t.length * o + 10;
    return (
      <C_no
        n={e}
        title="IPO readiness: workstreams by months before listing"
        note="Illustrative. Timing varies with the company, its records and market conditions."
      >
        <svg
          viewBox={`0 0 ${n} ${c}`}
          className="w-full h-auto"
          role="img"
          aria-label="Illustrative timeline of IPO readiness workstreams over the 24 months before listing"
        >
          {[-24, -18, -12, -6, 0].map((u) => (
            <g key={u}>
              <line x1={l(u)} x2={l(u)} y1={i - 8} y2={c - 6} stroke={Af} />
              <text x={l(u)} y={16} textAnchor="middle" fontSize="12" fill={to}>
                {u === 0 ? 'Listing' : `${u}m`}
              </text>
            </g>
          ))}
          {t.map(([u, p, m, g], y) => {
            const v = i + y * o;
            return (
              <g key={u}>
                <text x={0} y={v + 16} fontSize="13" fill={ke}>
                  {u}
                </text>
                <rect x={l(p)} y={v + 4} width={l(m) - l(p)} height={16} fill={g} />
              </g>
            );
          })}
        </svg>
      </C_no>
    );
  },
  Bf = ({ n: e }) => {
    const t = [
        ['Reported EBITDA', 100],
        ['One-off income', -9],
        ['Related-party pricing', -5],
        ['Owner and personal costs', 3],
        ['Run-rate adjustments', 2],
      ],
      n = 720,
      r = 300,
      s = 250,
      i = 30,
      o = 10,
      l = 110,
      c = (y) => s - (y / l) * (s - i),
      u = (n - o * 2) / (t.length + 1);
    let p = 0;
    const m = t.map(([y, v], k) => {
        const R = k === 0 ? 0 : p,
          h = k === 0 ? v : p + v;
        return (
          (p = h),
          {
            label: y,
            v,
            start: R,
            end: h,
            i: k,
          }
        );
      }),
      g = p;
    return (
      <C_no
        n={e}
        title="Quality of earnings: from reported to adjusted EBITDA"
        note="Illustrative example, reported EBITDA indexed to 100. Not client data."
      >
        <svg
          viewBox={`0 0 ${n} ${r + 40}`}
          className="w-full h-auto"
          role="img"
          aria-label={`Illustrative bridge from reported EBITDA of 100 to adjusted EBITDA of ${g}`}
        >
          <line x1={o} x2={n - o} y1={s} y2={s} stroke={ke} />
          {m.map((y) => {
            const v = o + y.i * u + u * 0.18,
              k = u * 0.64,
              R = c(Math.max(y.start, y.end)),
              h = Math.abs(c(y.start) - c(y.end)),
              d = y.i === 0 ? ke : y.v < 0 ? ma : ga;
            return (
              <g key={y.label}>
                <rect x={v} y={R} width={k} height={h} fill={d} />
                <text x={v + k / 2} y={R - 6} textAnchor="middle" fontSize="13" fill={ke}>
                  {y.i === 0 ? y.v : (y.v > 0 ? '+' : '') + y.v}
                </text>
                <foreignObject x={v - 8} y={s + 6} width={k + 16} height={40}>
                  <div
                    style={{
                      fontSize: 11,
                      lineHeight: '13px',
                      color: to,
                      textAlign: 'center',
                    }}
                  >
                    {y.label}
                  </div>
                </foreignObject>
              </g>
            );
          })}
          {(() => {
            const y = t.length,
              v = o + y * u + u * 0.18,
              k = u * 0.64;
            return (
              <g>
                <rect x={v} y={c(g)} width={k} height={s - c(g)} fill={ke} />
                <text x={v + k / 2} y={c(g) - 6} textAnchor="middle" fontSize="13" fontWeight="600" fill={ke}>
                  {g}
                </text>
                <foreignObject x={v - 8} y={s + 6} width={k + 16} height={40}>
                  <div
                    style={{
                      fontSize: 11,
                      lineHeight: '13px',
                      color: ke,
                      textAlign: 'center',
                      fontWeight: 600,
                    }}
                  >
                    Adjusted EBITDA
                  </div>
                </foreignObject>
              </g>
            );
          })()}
        </svg>
      </C_no>
    );
  },
  Ff = ({ n: e }) => {
    const t = [
        ['Processing and reconciliation', ke],
        ['Reporting', ma],
        ['Analysis and decision support', ga],
      ],
      n = [
        ['Typical starting point', [60, 30, 10]],
        ['Target operating model', [30, 30, 40]],
      ],
      r = 720,
      s = 190,
      i = 20,
      o = 34;
    return (
      <C_no
        n={e}
        title="Where finance team time goes, share of hours"
        note="Illustrative. The mix differs by business; the direction of travel is the point."
      >
        <svg
          viewBox={`0 0 ${r} 170`}
          className="w-full h-auto"
          role="img"
          aria-label="Illustrative shift of finance time from processing to analysis"
        >
          {n.map(([l, c], u) => {
            let p = 0;
            const m = 20 + u * 56;
            return (
              <g key={l}>
                <text x={0} y={m + 22} fontSize="13" fill={ke}>
                  {l}
                </text>
                {c.map((g, y) => {
                  const v = s + (p / 100) * (r - s - i),
                    k = (g / 100) * (r - s - i);
                  return (
                    (p += g),
                    (
                      <g key={y}>
                        <rect x={v} y={m} width={k} height={o} fill={t[y][1]} stroke="#fff" />
                        <text
                          x={v + k / 2}
                          y={m + 22}
                          textAnchor="middle"
                          fontSize="13"
                          fill={y === 2 ? ke : '#fff'}
                        >
                          {g}%
                        </text>
                      </g>
                    )
                  );
                })}
              </g>
            );
          })}
          {t.map(([l, c], u) => (
            <g transform={`translate(${u * 235}, 145)`} key={l}>
              <rect width="12" height="12" fill={c} />
              <text x="18" y="11" fontSize="12" fill={to}>
                {l}
              </text>
            </g>
          ))}
        </svg>
      </C_no>
    );
  },
  ai = {
    'ipo-timeline': Pf,
    'earnings-bridge': Bf,
    'finance-time': Ff,
  },
  vl = {
    'virtual-cfo': 'finance-time',
    'finance-operations': 'finance-time',
  },
  Tf = ({ onNavigate: e, selectedArticleSlug: t }) => {
    const n = t
      ? _t.find(
          (o) =>
            o.slug === t || o.id === t || (t.includes('erp-goes-live') && o.slug.includes('erp-goes-live')),
        )
      : null;
    if (n)
      return (
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 bg-white font-sans text-[#344B58]">
          <a
            href="/insights"
            onClick={(o) => {
              (o.preventDefault(), e('/insights'));
            }}
            className="breadcrumb inline-flex items-center gap-2 typo-meta text-[#0057C2] hover:underline font-semibold"
            aria-label="Return to all insights"
          >
            <Ra className="w-4 h-4" />
            <span>Back to all insights</span>
          </a>
          <div className="space-y-4 border-b border-[#E5E7EB] pb-8">
            <div className="flex items-center gap-3 typo-meta text-[#4F6270]">
              <span className="typo-eyebrow text-[#0057C2]">{n.category}</span>
              <span>•</span>
              <span>{n.readingTime || n.readTime}</span>
              <span>•</span>
              <span>{n.date || n.publishedDate}</span>
            </div>
            <h1 className="typo-h1 text-[#112B3A] typo-width-h1 text-balance">{n.title}</h1>
            <div className="flex items-center gap-3 pt-2">
              <div className="w-10 h-10 bg-[#112B3A] text-white typo-card-heading flex items-center justify-center font-bold">
                JDS
              </div>
              <div>
                <div className="typo-meta font-semibold text-[#112B3A]">{n.author}</div>
                <div className="typo-meta text-[#4F6270]">{n.role}</div>
              </div>
            </div>
          </div>
          <p className="border-l-2 border-[#0057C2] pl-6 font-serif text-[22px] sm:text-[26px] leading-snug text-[#112B3A] text-left">
            {n.abstract || n.summary}
          </p>
          <div className="space-y-10">
            {n.sections.map((o, l) => (
              <div className="space-y-4" key={l}>
                <h2 className="typo-h2 text-[#112B3A] typo-width-h2 text-balance pt-2">{o.heading}</h2>
                {o.paragraphs.map((c, u) => (
                  <p className="typo-article-body text-[#344B58] typo-width-article text-left" key={u}>
                    {c}
                  </p>
                ))}
                {o.graphic && ai[o.graphic] && (
                  <div className="py-4">
                    {ci.createElement(ai[o.graphic], {
                      n: '1',
                    })}
                  </div>
                )}
                {o.callout && (
                  <div className="my-6 p-6 bg-[#112B3A] text-white border border-[#1E293B] typo-quote text-left">
                    “{o.callout}”
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="bg-[#112B3A] text-white p-8 border border-[#1E293B] space-y-4">
            <div className="typo-eyebrow text-white">Key points</div>
            <ul className="space-y-3 typo-card-desc text-white">
              {n.strategicTakeaways.map((o, l) => (
                <li className="flex items-start gap-2" key={l}>
                  <span className="text-white shrink-0 mt-0.5">•</span>
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#F8F9FA] p-8 border border-[#E5E7EB] flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-md">
              <h4 className="typo-card-heading text-[#112B3A]">Want to talk this through?</h4>
              <p className="typo-card-desc text-[#4F6270]">Write to us or call our office.</p>
            </div>
            <button
              onClick={() => e('/contact')}
              className="typo-btn bg-[#112B3A] hover:bg-[#0057C2] text-white transition-colors shrink-0 flex items-center gap-2 px-6 py-3"
            >
              <span>Contact us</span>
              <C_ee className="w-4 h-4 text-white" />
            </button>
          </div>
        </article>
      );
    const [r, ...s] = _t,
      i = (o) => (l) => {
        (l.preventDefault(), e(`/insights/${o}`));
      };
    return (
      <div className="bg-white font-sans text-[#344B58]">
        <section className="relative isolate overflow-hidden bg-[#0B1F2B] text-white">
          <img
            src="/images/cap-finance-transformation.webp"
            alt="Analytics dashboards on a laptop screen"
            className="absolute inset-0 -z-10 w-full h-full object-cover opacity-30 hero-zoom"
          />
          <div
            className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1F2B] via-[#0B1F2B]/90 to-[#0B1F2B]/60"
            aria-hidden="true"
          />
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-10 sm:pb-12">
            <div className="max-w-3xl space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-[#9CC3F5]" />
                <span className="typo-eyebrow text-[#9CC3F5]">Insights</span>
              </div>
              <h1 className="typo-h1 text-white typo-width-h1 text-balance">
                Perspectives for the finance function
              </h1>
              <p className="typo-intro text-white/80 typo-width-intro">
                Points of view on cash, the close, reporting and finance operations, written for leadership
                and finance teams.
              </p>
            </div>
          </div>
        </section>
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <a
            href={`/insights/${r.slug}`}
            onClick={i(r.slug)}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-8 border-t-2 border-[#112B3A] pt-8 pb-12"
          >
            <div className="lg:col-span-4 space-y-2 typo-meta text-[#4F6270]">
              <div className="typo-eyebrow text-[#0057C2]">
                {'Featured · '}
                {r.category}
              </div>
              <div>{r.readingTime || r.readTime}</div>
            </div>
            <div className="lg:col-span-8 space-y-4">
              <h2 className="font-serif text-[28px] sm:text-[40px] leading-tight text-[#112B3A] group-hover:text-[#0057C2] transition-colors text-balance">
                {r.title}
              </h2>
              <p className="typo-body text-[#344B58] max-w-2xl">{r.abstract || r.summary}</p>
              <span className="inline-flex items-center gap-1 typo-btn text-[#0057C2]">
                {'Read the article '}
                <Fh className="w-4 h-4" />
              </span>
            </div>
          </a>
          <ul className="border-t border-[#E5E7EB]">
            {s.map((o) => (
              <li className="border-b border-[#E5E7EB]" key={o.id}>
                <a
                  href={`/insights/${o.slug}`}
                  onClick={i(o.slug)}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 py-8"
                >
                  <div className="lg:col-span-4 typo-meta text-[#4F6270] space-y-1">
                    <div className="typo-eyebrow text-[#0057C2]">{o.category}</div>
                    <div>{o.readingTime || o.readTime}</div>
                  </div>
                  <div className="lg:col-span-8 space-y-2">
                    <h2 className="typo-h3 text-[#112B3A] group-hover:text-[#0057C2] transition-colors text-balance">
                      {o.title}
                    </h2>
                    <p className="typo-card-desc text-[#344B58] max-w-2xl">{o.abstract || o.summary}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20">
          <div className="bg-[#112B3A] p-8 sm:p-12 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <h2 className="typo-h3 text-white">Questions about a topic covered here?</h2>
              <p className="typo-body text-white/80">Write to us or call our office.</p>
            </div>
            <a
              href="/contact"
              onClick={(o) => {
                (o.preventDefault(), e('/contact'));
              }}
              className="typo-btn bg-[#0057C2] hover:bg-white hover:text-[#112B3A] text-white shrink-0 inline-flex items-center gap-2 px-6 py-3 self-start sm:self-auto transition-colors"
            >
              <span>Contact us</span>
              <C_ee className="w-4 h-4" />
            </a>
          </div>
        </section>
      </div>
    );
  },
  Rf = [
    {
      name: 'Rakesh Darji',
      role: 'Partner and co-founder',
      focus: ['Accounting (Ind AS)', 'Tax', 'FP&A', 'Fintech', 'HR Services', 'Payroll'],
      background: [
        'More than 20 years of corporate experience and professional expertise.',
        'Former Adani Group.',
        'Accounting under Ind AS, taxation, and financial planning and analysis (FP&A), with experience in fintech.',
        'Leads the firm’s HR Services practice.',
        'Sets up and runs HR, payroll and statutory compliance for start-ups, SMEs, family businesses and Indian subsidiaries of foreign companies.',
        'Oversees HR policies, salary structuring, PF, ESIC and labour law compliance, and the transition to the Labour Codes.',
        'HR audits and due diligence for businesses preparing for fundraising, an acquisition or an IPO.',
      ],
    },
  ],
  Mf = [
    {
      title: 'Senior attention',
      text: 'Experienced finance professionals lead every engagement, sit in the meetings that matter and review everything we deliver.',
    },
    {
      title: 'Evidence over assertion',
      text: 'Every figure we report ties back to the ledger and the bank, and we show the working.',
    },
    {
      title: 'Built to be handed over',
      text: 'We design processes, models and controls your team can run without us, and we write them down.',
    },
    {
      title: 'Discretion',
      text: 'Client information is used only for the engagement and shared only with the people you approve.',
    },
  ],
  If = ({ onNavigate: e }) => (
    <div className="bg-white font-sans text-[#344B58]">
      <section className="relative isolate overflow-hidden bg-[#0B1F2B] text-white">
        <img
          src="/images/office-reception.webp"
          alt="A bright, modern office reception"
          className="absolute inset-0 -z-10 w-full h-full object-cover opacity-35 hero-zoom"
          width={1600}
          height={1066}
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1F2B] via-[#0B1F2B]/90 to-[#0B1F2B]/65"
          aria-hidden="true"
        />
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-10 sm:pb-12">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-[#9CC3F5]" />
              <span className="typo-eyebrow text-[#9CC3F5]">About the firm</span>
            </div>
            <h1 className="typo-h1 text-white typo-width-h1">About JDS Advisory LLP</h1>
            <p className="typo-intro text-white/80 typo-width-intro">
              An advisory and consulting firm based in Ahmedabad, working with promoters, boards, finance
              leaders and HR teams in India and abroad.
            </p>
          </div>
        </div>
      </section>
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <span className="typo-eyebrow text-[#0057C2]">Why we exist</span>
        </div>
        <div className="lg:col-span-8 space-y-6">
          <p className="font-serif text-[24px] sm:text-[30px] leading-snug text-[#112B3A]">
            Businesses often outgrow their finance function. Revenue scales, entities multiply and lenders ask
            more, while the close, the forecast and the controls stay where they were.
          </p>
          <p className="typo-body text-[#344B58]">
            We work with leadership and finance teams to close that gap: a cash and working capital view the
            board can rely on, a faster and cleaner close, reporting that supports decisions, and systems and
            data that scale with the business. We also advise on direct and indirect tax and regulatory
            compliance, and run HR, payroll and labour law compliance as one integrated service, so people,
            payroll, tax and the books stay aligned.
          </p>
          <p className="typo-body text-[#344B58]">
            For clients and accounting firms in the UK, the US and Australia, we also run technology-led
            finance and accounting operations: automated bank and transaction processing, monthly
            reconciliations, management accounts and a year-end file ready for the auditor or tax adviser.
          </p>
          <p className="typo-body text-[#344B58]">
            In both, we work alongside the in-house team rather than around it.
          </p>
        </div>
      </section>
      <section className="border-t border-[#E5E7EB]" aria-labelledby="partners-heading">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-12 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 space-y-3">
              <span className="typo-eyebrow text-[#0057C2]">Leadership</span>
              <h2 id="partners-heading" className="typo-h2 text-[#112B3A]">
                Who leads the work
              </h2>
            </div>
            <p className="lg:col-span-8 typo-body text-[#344B58] self-end">
              Engagements are led by the firm's partner, who works directly with each client.
            </p>
          </div>
          <ul className="grid grid-cols-1 max-w-3xl gap-x-10 gap-y-12">
            {Rf.map((t) => (
              <li className="border-t-2 border-[#112B3A] pt-5 space-y-4" data-testid="partner" key={t.name}>
                <div className="flex items-center gap-5">
                  {t.photo && (
                    <img
                      src={t.photo}
                      alt={`Portrait of ${t.name}`}
                      width={385}
                      height={385}
                      loading="lazy"
                      className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover shrink-0 ring-4 ring-[#EEF4FC]"
                    />
                  )}
                  <div>
                    <h3 className="typo-h3 text-[#112B3A]">{t.name}</h3>
                    <div className="typo-meta text-[#4F6270] mt-1">{t.role}</div>
                    {t.headline && <div className="typo-card-desc text-[#344B58] mt-1">{t.headline}</div>}
                  </div>
                </div>
                <div className="typo-eyebrow text-[#0057C2] leading-relaxed">{t.focus.join(' · ')}</div>
                <ul className="space-y-2 typo-card-desc text-[#344B58]">
                  {t.background.map((n) => (
                    <li className="flex gap-2" key={n}>
                      <span className="text-[#0057C2]" aria-hidden="true">
                        –
                      </span>
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-[#F5F3EF]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-3">
            <span className="typo-eyebrow text-[#0057C2]">How we work</span>
            <h2 className="typo-h2 text-[#112B3A]">What clients can expect</h2>
          </div>
          <ol className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
            {Mf.map((t, n) => (
              <li className="border-t-2 border-[#112B3A] pt-4 space-y-2" key={t.title}>
                <div className="typo-meta text-[#0057C2]">0{n + 1}</div>
                <h3 className="typo-card-heading text-[#112B3A]">{t.title}</h3>
                <p className="typo-card-desc text-[#344B58]">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-12">
        <div className="bg-[#112B3A] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <h2 className="typo-h3 text-white max-w-xl">Get in touch</h2>
          <button
            onClick={() => e('/contact')}
            className="px-7 py-3.5 typo-btn bg-[#0057C2] text-white hover:bg-white hover:text-[#112B3A] transition-colors inline-flex items-center gap-2 self-start md:self-auto"
          >
            <span>Contact us</span>
            <C_ee className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  ),
  Ar = 'info@jdsadvisoryllp.com',
  Df = () => {
    const [e, t] = D.useState({
        fullName: '',
        company: '',
        workEmail: '',
        areaOfInterest: '',
        message: '',
      }),
      [n, r] = D.useState({}),
      [s, i] = D.useState(!1),
      [o, l] = D.useState(''),
      [c, u] = D.useState(!1),
      [st, setSt] = D.useState('idle'),
      [bot, setBot] = D.useState(''),
      p = (f) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f),
      m = (f) => {
        const { name: x, value: j } = f.target;
        t((C) => ({
          ...C,
          [x]: j,
        }));
      },
      g = (f) => {
        r((x) => ({
          ...x,
          [f.target.name]: !0,
        }));
      },
      y = async (f) => {
        (f.preventDefault(),
          r({
            fullName: !0,
            company: !0,
            workEmail: !0,
            areaOfInterest: !0,
            message: !0,
          }));
        const x = e.fullName.trim().length > 0,
          j = e.company.trim().length > 0,
          C = e.workEmail.trim().length > 0 && p(e.workEmail),
          E = e.message.trim().length > 0;
        if (!x || !j || !C || !E) return;
        const A = `Enquiry from ${e.company.trim()}`,
          O = [
            `Name: ${e.fullName.trim()}`,
            `Company: ${e.company.trim()}`,
            `Email: ${e.workEmail.trim()}`,
            e.areaOfInterest ? `Area of interest: ${e.areaOfInterest}` : '',
            '',
            e.message.trim(),
          ].filter((F, xe) => F !== '' || xe === 4).join(`
`);
        if (st === 'sending') return;
        if (bot) {
          setSt('sent');
          return;
        }
        (setSt('sending'), i(!1));
        try {
          const res = await fetch(WEB3FORMS_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              access_key: WEB3FORMS_ACCESS_KEY,
              subject: `Website enquiry: ${e.company.trim()}`,
              from_name: 'JDS Advisory LLP website',
              name: e.fullName.trim(),
              company: e.company.trim(),
              email: e.workEmail.trim(),
              area_of_interest: e.areaOfInterest || 'Not specified',
              message: e.message.trim(),
              page: window.location.href,
            }),
          });
          const json = await res.json().catch(() => ({}));
          if (!res.ok || !json.success) throw new Error(json.message || `HTTP ${res.status}`);
          (setSt('sent'),
            t({ fullName: '', company: '', workEmail: '', areaOfInterest: '', message: '' }),
            r({}));
        } catch {
          // Sending failed: fall back to preparing an email in the visitor's own email app.
          (setSt('error'),
            l(`Subject: ${A}

${O}`),
            u(!1),
            i(!0));
        }
      },
      mailtoHref = () => {
        const A = `Enquiry from ${e.company.trim()}`;
        return `mailto:${Ar}?subject=${encodeURIComponent(A)}&body=${encodeURIComponent(o.replace(/^Subject:.*\n\n/, ''))}`;
      },
      v = async () => {
        try {
          (await navigator.clipboard.writeText(o), u(!0));
        } catch {
          u(!1);
        }
      },
      k = n.fullName && !e.fullName.trim(),
      R = n.company && !e.company.trim(),
      h = n.workEmail && (!e.workEmail.trim() || !p(e.workEmail)),
      d = n.message && !e.message.trim();
    return (
      <div className="space-y-12 pb-16 bg-white font-sans text-[#344B58]">
        <section className="relative isolate overflow-hidden bg-[#0B1F2B] text-white">
        <img
          src="/images/glass-building.webp"
          alt="A glass office building"
          className="absolute inset-0 -z-10 w-full h-full object-cover opacity-35 hero-zoom"
          width={1600}
          height={1066}
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1F2B] via-[#0B1F2B]/90 to-[#0B1F2B]/65"
          aria-hidden="true"
        />
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-10 sm:pb-12">
            <div className="max-w-4xl space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-8 h-px bg-[#9CC3F5]" />
                <span className="typo-eyebrow text-[#9CC3F5]">Contact</span>
              </div>
              <h1 className="typo-h1 text-white typo-width-h1 text-balance">Start a conversation</h1>
              <p className="typo-intro text-white/80 typo-width-intro">
                Tell us briefly about your finance agenda. A senior member of our team will read it and reply
                to arrange a first conversation, in confidence.
              </p>
            </div>
          </div>
        </section>
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 bg-white p-6 sm:p-10 border border-[#E5E7EB] shadow-sm space-y-8">
              {st === 'sent' && (
                <div
                  role="status"
                  aria-live="polite"
                  data-testid="sent-notice"
                  className="p-5 bg-[#ECFDF3] border border-[#A6E3BF] text-[#112B3A] space-y-2 text-left"
                >
                  <div className="flex items-center gap-2 font-semibold text-[#112B3A]">
                    <Th className="w-5 h-5 shrink-0 text-[#15803D]" />
                    <span>Thank you, your enquiry has been sent</span>
                  </div>
                  <p className="typo-card-desc text-[#344B58]">
                    A senior member of our team will read it and reply by email, usually within one working
                    day. For anything urgent, call us on +91 93773 84031.
                  </p>
                </div>
              )}
              {s && (
                <div
                  role="alert"
                  aria-live="polite"
                  data-testid="draft-notice"
                  className="p-5 bg-[#FFF8EB] border border-[#F2D6A2] text-[#112B3A] space-y-3 text-left"
                >
                  <div className="flex items-center gap-2 font-semibold text-[#112B3A]">
                    <Uh className="w-5 h-5 shrink-0 text-[#B45309]" />
                    <span>We couldn't send your enquiry just now</span>
                  </div>
                  <p className="typo-card-desc text-[#344B58]">
                    {'Please send it by email instead: open it in your email app, or copy the message and send it to '}
                    {Ar}. You can also call us on +91 93773 84031.
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={v}
                      className="px-4 py-2 border border-[#112B3A] text-[#112B3A] typo-btn hover:bg-[#112B3A] hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#0057C2]"
                    >
                      {c ? 'Copied' : 'Copy message'}
                    </button>
                    <a href={mailtoHref()} className="typo-btn text-[#0057C2] underline">
                      Open in my email app
                    </a>
                  </div>
                </div>
              )}
              <form onSubmit={y} noValidate className="space-y-6">
                <div className="space-y-1 border-b border-[#E5E7EB] pb-3 text-left">
                  <h2 className="typo-h3 text-[#112B3A]">Write to us</h2>
                  <p className="typo-helper text-[#4F6270]">
                    Fields marked with an asterisk (*) are required.
                  </p>
                </div>
                <input
                  type="text"
                  name="botcheck"
                  value={bot}
                  onChange={(f) => setBot(f.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <div className="text-left">
                  <label htmlFor="fullName" className="block typo-label text-[#112B3A] mb-1.5">
                    {'Full name '}
                    <span className="text-[#0057C2]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    aria-required="true"
                    aria-invalid={k ? 'true' : 'false'}
                    aria-describedby={k ? 'fullName-error' : void 0}
                    value={e.fullName}
                    onChange={m}
                    onBlur={g}
                    placeholder="e.g. Rajesh Mehta"
                    className={`w-full px-3.5 py-2.5 typo-input border ${k ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1]'} text-[#112B3A] bg-white min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#0057C2] focus:border-transparent transition-all`}
                  />
                  {k && (
                    <span
                      id="fullName-error"
                      className="error-message typo-helper text-rose-600 mt-1 block flex items-center gap-1"
                    >
                      <Er className="w-3.5 h-3.5 shrink-0" />
                      <span>Full name is required.</span>
                    </span>
                  )}
                </div>
                <div className="text-left">
                  <label htmlFor="company" className="block typo-label text-[#112B3A] mb-1.5">
                    {'Company '}
                    <span className="text-[#0057C2]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    required
                    aria-required="true"
                    aria-invalid={R ? 'true' : 'false'}
                    aria-describedby={R ? 'company-error' : void 0}
                    value={e.company}
                    onChange={m}
                    onBlur={g}
                    placeholder="e.g. Apex Precision Engineering Pvt Ltd"
                    className={`w-full px-3.5 py-2.5 typo-input border ${R ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1]'} text-[#112B3A] bg-white min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#0057C2] focus:border-transparent transition-all`}
                  />
                  {R && (
                    <span
                      id="company-error"
                      className="error-message typo-helper text-rose-600 mt-1 block flex items-center gap-1"
                    >
                      <Er className="w-3.5 h-3.5 shrink-0" />
                      <span>Company name is required.</span>
                    </span>
                  )}
                </div>
                <div className="text-left">
                  <label htmlFor="workEmail" className="block typo-label text-[#112B3A] mb-1.5">
                    {'Work email '}
                    <span className="text-[#0057C2]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="workEmail"
                    name="workEmail"
                    type="email"
                    required
                    aria-required="true"
                    aria-invalid={h ? 'true' : 'false'}
                    aria-describedby={h ? 'workEmail-error' : void 0}
                    value={e.workEmail}
                    onChange={m}
                    onBlur={g}
                    placeholder="rajesh@apexmfg.in"
                    className={`w-full px-3.5 py-2.5 typo-input border ${h ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1]'} text-[#112B3A] bg-white min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#0057C2] focus:border-transparent transition-all`}
                  />
                  {h && (
                    <span
                      id="workEmail-error"
                      className="error-message typo-helper text-rose-600 mt-1 block flex items-center gap-1"
                    >
                      <Er className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {e.workEmail.trim()
                          ? 'Please enter a valid work email address.'
                          : 'Work email is required.'}
                      </span>
                    </span>
                  )}
                </div>
                <div className="text-left">
                  <label htmlFor="areaOfInterest" className="block typo-label text-[#112B3A] mb-1.5">
                    Area of interest (Optional)
                  </label>
                  <select
                    id="areaOfInterest"
                    name="areaOfInterest"
                    value={e.areaOfInterest}
                    onChange={m}
                    className="w-full px-3.5 py-2.5 typo-input border border-[#CBD5E1] text-[#112B3A] min-h-[44px] bg-white focus:outline-none focus:ring-2 focus:ring-[#0057C2] focus:border-transparent transition-all"
                  >
                    <option value="">Select an area (optional)</option>
                    {W.map((f) => (
                      <option value={f.title} key={f.id}>
                        {f.title}
                      </option>
                    ))}
                    <option value="Something else">Something else</option>
                  </select>
                </div>
                <div className="text-left">
                  <label htmlFor="message" className="block typo-label text-[#112B3A] mb-1.5">
                    {'How can we help? '}
                    <span className="text-[#0057C2]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    aria-required="true"
                    rows={5}
                    aria-invalid={d ? 'true' : 'false'}
                    aria-describedby={d ? 'message-error' : void 0}
                    value={e.message}
                    onChange={m}
                    onBlur={g}
                    placeholder="Briefly describe your operating context, debt structure, month-end close cycle, or specific finance challenge..."
                    className={`w-full px-3.5 py-2.5 typo-input border ${d ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1]'} text-[#112B3A] bg-white focus:outline-none focus:ring-2 focus:ring-[#0057C2] focus:border-transparent transition-all break-words`}
                  />
                  {d && (
                    <span
                      id="message-error"
                      className="error-message typo-helper text-rose-600 mt-1 block flex items-center gap-1"
                    >
                      <Er className="w-3.5 h-3.5 shrink-0" />
                      <span>Please add a short message.</span>
                    </span>
                  )}
                </div>
                <div className="p-4 bg-[#F8F9FA] border border-[#E5E7EB] typo-helper text-[#4F6270] text-left">
                  We use what you send only to reply to your enquiry, and we never sell it. See our{' '}
                  <a href="/privacy" className="text-[#0057C2] underline">
                    privacy notice
                  </a>
                  .
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <div className="typo-helper text-[#4F6270] text-left">We will reply to you by email.</div>
                  <button
                    type="submit"
                    disabled={st === 'sending'}
                    className="w-full sm:w-auto px-8 py-3.5 bg-[#112B3A] hover:bg-[#0057C2] disabled:opacity-70 disabled:cursor-wait text-white typo-btn shadow-sm transition-all flex items-center justify-center gap-2 border border-[#112B3A] focus:outline-none focus:ring-2 focus:ring-[#0057C2] focus:ring-offset-2"
                  >
                    {st === 'sending' ? (
                      D.createElement(tf, { className: 'w-4 h-4 animate-spin', 'aria-hidden': 'true' })
                    ) : (
                      <C_ha className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>{st === 'sending' ? 'Sending…' : 'Send enquiry'}</span>
                  </button>
                </div>
              </form>
            </div>
            <div className="lg:col-span-5 space-y-8 text-left">
              <div className="bg-[#112B3A] p-8 border border-[#1E293B] text-white space-y-6">
                <div className="space-y-1">
                  <div className="typo-eyebrow text-white">Office</div>
                  <h3 className="typo-h3 text-white">Ahmedabad</h3>
                </div>
                <div className="space-y-4 typo-meta text-white">
                  <div className="flex items-start gap-3">
                    <Iu className="w-4 h-4 text-white shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white">Address:</span>
                      <p className="text-white mt-0.5 leading-relaxed">
                        1 Upper, Navdeep Complex
                        <br />
                        Nr Avon School, Opp Sarthi Bungalows
                        <br />
                        Memnagar, Ahmedabad, Gujarat 380052
                        <br />
                        India
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <C_ha className="w-4 h-4 text-white shrink-0" />
                    <div>
                      <span className="font-semibold text-white">Email:</span>
                      <p className="mt-0.5">
                        <a
                          href="mailto:info@jdsadvisoryllp.com"
                          className="text-white hover:underline font-medium"
                        >
                          info@jdsadvisoryllp.com
                        </a>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Du className="w-4 h-4 text-white shrink-0" />
                    <div>
                      <span className="font-semibold text-white">Phone:</span>
                      <p className="mt-0.5">
                        <a href="tel:+919377384031" className="text-white hover:underline font-medium">
                          +91 93773 84031
                        </a>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mu className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
                    <div>
                      <span className="font-semibold text-white">LinkedIn:</span>
                      <p className="mt-0.5">
                        <a
                          href="https://www.linkedin.com/company/jdsadvisoryllp/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white hover:underline font-medium"
                        >
                          JDS Advisory LLP<span className="sr-only">{' on LinkedIn (opens in a new tab)'}</span>
                        </a>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Ih className="w-4 h-4 text-white shrink-0" />
                    <div>
                      <span className="font-semibold text-white">Hours:</span>
                      <p className="text-white mt-0.5">Monday to Friday: 09:30 – 18:30 IST</p>
                    </div>
                  </div>
                </div>
                <div className="pt-4 border-t border-[#1E293B]">
                  <p className="typo-helper text-slate-300">
                    We can sign an NDA before you share any documents.
                  </p>
                </div>
              </div>
              <div className="bg-[#F8F9FA] p-6 border border-[#E5E7EB] space-y-4">
                <h4 className="typo-card-heading text-[#112B3A] flex items-center gap-2">
                  <C_fa className="w-4 h-4 text-[#0057C2]" />
                  <span>How we work</span>
                </h4>
                <div className="space-y-4 typo-card-desc text-[#344B58]">
                  <div>
                    <strong className="text-[#112B3A] font-medium">1. Senior people:</strong>
                    <p className="typo-meta text-[#4F6270] mt-0.5">
                      Your first conversation, and the work after it, is led by an experienced finance
                      professional.
                    </p>
                  </div>
                  <div>
                    <strong className="text-[#112B3A] font-medium">2. Confidentiality:</strong>
                    <p className="typo-meta text-[#4F6270] mt-0.5">
                      We treat everything you share as confidential, and can sign a non-disclosure agreement
                      first if you prefer.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  },
  C__f = ({ onNavigate: e }) => (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 pb-16 bg-white font-sans text-[#344B58]">
      <button
        onClick={() => (e == null ? void 0 : e('/'))}
        className="inline-flex items-center gap-1.5 typo-meta text-[#0057C2] hover:underline font-semibold focus:outline-none focus:ring-2 focus:ring-[#0057C2]"
      >
        <Ra className="w-4 h-4" />
        <span>Back to home</span>
      </button>
      <div className="space-y-4 border-b border-[#E5E7EB] pb-8 text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F8F9FA] border border-[#E5E7EB] text-[#112B3A]">
          <C_eo className="w-3.5 h-3.5 text-[#0057C2]" />
          <span className="typo-eyebrow text-[#0057C2]">Privacy</span>
        </div>
        <h1 className="typo-h1 text-[#112B3A] typo-width-h1 text-balance">Privacy notice</h1>
        <p className="typo-meta text-[#4F6270]">JDS Advisory LLP · Last updated November 2026</p>
      </div>
      <div className="space-y-10 text-left">
        <section className="space-y-3">
          <h2 className="typo-h3 text-[#112B3A]">1. Who we are</h2>
          <p className="typo-legal text-[#344B58] typo-width-body">
            This website is run by JDS Advisory LLP, Ahmedabad, India (“we”, “us”). This notice explains what
            personal data we receive through the website and how we use it.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="typo-h3 text-[#112B3A]">2. What this website collects</h2>
          <p className="typo-legal text-[#344B58] typo-width-body">
            The website does not use analytics, advertising or tracking cookies, and it does not ask you to
            create an account.
          </p>
          <p className="typo-legal text-[#344B58] typo-width-body">
            When you submit the contact form, your name, company, email address, area of interest and message
            are sent to us by email through Web3Forms, a form-delivery service. We do not store them on this
            website. You can also write to us directly by email instead.
          </p>
          <p className="typo-legal text-[#344B58] typo-width-body">
            Like any website, the pages are delivered by a hosting provider, and the fonts are loaded from
            Google Fonts. These providers receive standard technical information, such as your IP address and
            browser type, in order to deliver the pages.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="typo-h3 text-[#112B3A]">3. How we use what you send us</h2>
          <p className="typo-legal text-[#344B58] typo-width-body">
            We use the details in your email only to reply to your enquiry, to check for conflicts of interest
            and, if you wish, to arrange a conversation. We do not sell your personal data or use it for
            advertising.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="typo-h3 text-[#112B3A]">4. How long we keep it</h2>
          <p className="typo-legal text-[#344B58] typo-width-body">
            We keep enquiry emails only for as long as we need them for that purpose, or longer where the law
            requires us to. If you become a client, your engagement letter will set out how we handle your
            information.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="typo-h3 text-[#112B3A]">5. Your choices</h2>
          <p className="typo-legal text-[#344B58] typo-width-body">
            You can ask us what personal data we hold about you, ask us to correct it, or ask us to delete it.
            We aim to handle personal data in line with India’s Digital Personal Data Protection Act, 2023.
          </p>
        </section>
        <section className="space-y-3 p-6 sm:p-8 bg-[#F8F9FA] border border-[#E5E7EB]">
          <h2 className="typo-card-heading text-[#112B3A] flex items-center gap-2">
            <C_fa className="w-5 h-5 text-[#0057C2]" />
            <span>6. Contact for privacy questions</span>
          </h2>
          <p className="typo-card-desc text-[#4F6270]">
            For any question or request about your personal data, please write to us:
          </p>
          <div className="typo-meta space-y-2 pt-2 text-[#112B3A]">
            <div>
              <strong className="font-semibold">Office:</strong>
              {' 1 Upper, Navdeep Complex, Nr Avon School, Opp Sarthi Bungalows, Memnagar, Ahmedabad, Gujarat 380052, India'}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <C_ha className="w-4 h-4 text-[#0057C2]" />
              <strong className="font-semibold">Email:</strong>{' '}
              <a href="mailto:info@jdsadvisoryllp.com" className="text-[#0057C2] font-semibold hover:underline">
                info@jdsadvisoryllp.com
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  ),
  Lf = [
    {
      heading: 'About this site',
      paras: [
        'This website is operated by JDS Advisory LLP, with its registered office at 1 Upper, Navdeep Complex, Nr Avon School, Opp Sarthi Bungalows, Memnagar, Ahmedabad, Gujarat 380052, India.',
        'By using this site you agree to these terms. If you do not agree, please do not use the site.',
      ],
    },
    {
      heading: 'Information only, not advice',
      paras: [
        'The content on this site, including articles and examples, is general information. It is not professional advice and does not take account of your circumstances. Do not act on it without advice on your own situation.',
        'Advice is given only under a signed engagement letter that sets out the scope, the terms and the responsibilities of each side. Reading this site, or contacting us, does not create a client relationship.',
      ],
    },
    {
      heading: 'Professional rules',
      paras: [
        'This site is provided for information only. It is not an advertisement or a solicitation of work, and nothing on it is intended to create a client relationship.',
        'Where the firm is the statutory auditor of a company, it does not provide services that the Code of Ethics or the Companies Act, 2013 do not permit an auditor to provide to that company.',
      ],
    },
    {
      heading: 'Illustrations',
      paras: [
        'Charts marked as illustrative show how an analysis works; they are not client data and do not predict results.',
      ],
    },
    {
      heading: 'Accuracy and liability',
      paras: [
        'We take care to keep the content accurate and current, but we do not warrant that it is complete or up to date. To the extent the law allows, we are not liable for any loss arising from reliance on the content of this site.',
      ],
    },
    {
      heading: 'Intellectual property',
      paras: [
        'The text, design and graphics on this site belong to JDS Advisory LLP or are used with permission. You may share links and short quotations with attribution. Please ask before reproducing anything else.',
      ],
    },
    {
      heading: 'Links to other sites',
      paras: ['We are not responsible for the content or privacy practices of websites we link to.'],
    },
    {
      heading: 'Governing law',
      paras: [
        'These terms are governed by the laws of India, and the courts at Ahmedabad have jurisdiction.',
      ],
    },
    {
      heading: 'Changes',
      paras: [
        'We may update these terms from time to time. The version on this page applies when you use the site.',
      ],
    },
  ],
  C_zf = ({ onNavigate: e }) => (
    <div className="bg-white font-sans text-[#344B58]">
      <section className="bg-[#0B1F2B] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-10 sm:pb-12">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-[#9CC3F5]" />
              <span className="typo-eyebrow text-[#9CC3F5]">Legal</span>
            </div>
            <h1 className="typo-h1 text-white typo-width-h1">Terms of use and disclaimer</h1>
            <p className="typo-intro text-white/80 typo-width-intro">
              The terms that apply to this website, and the limits of the information on it.
            </p>
          </div>
        </div>
      </section>
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-10">
        {Lf.map((t) => (
          <div className="space-y-3" key={t.heading}>
            <h2 className="typo-h3 text-[#112B3A]">{t.heading}</h2>
            {t.paras.map((n) => (
              <p className="typo-body text-[#344B58]" key={n.slice(0, 24)}>
                {n}
              </p>
            ))}
          </div>
        ))}
        <p className="typo-meta text-[#4F6270] border-t border-[#E5E7EB] pt-6">
          Questions about these terms:{' '}
          <a
            href="/contact"
            onClick={(t) => {
              (t.preventDefault(), e('/contact'));
            }}
            className="text-[#0057C2] underline underline-offset-4"
          >
            contact us
          </a>
          .
        </p>
      </section>
    </div>
  ),
  Of = {
    'virtual-cfo': ['when-a-virtual-cfo-makes-sense', 'why-profit-does-not-always-become-cash'],
    'working-capital-treasury': ['why-profit-does-not-always-become-cash'],
    'finance-operations': ['making-month-end-reporting-useful-to-management'],
    'finance-transformation': ['making-month-end-reporting-useful-to-management'],
    'global-bookkeeping': ['what-your-accountant-needs-at-year-end'],
  },
  Pr = ({ to: e, onNavigate: t, className: n, children: r }) => (
    <a
      href={e}
      onClick={(s) => {
        (s.preventDefault(), t(e));
      }}
      className={n}
    >
      {r}
    </a>
  ),
  Wf = ({ service: e, onNavigate: t }) => {
    const n = W.findIndex((o) => o.id === e.id),
      C_r = vl[e.id] ? ai[vl[e.id]] : null,
      s = (Of[e.id] || []).map((o) => _t.find((l) => l.slug === o)).filter(Boolean),
      i = W.filter((o) => o.id !== e.id);
    return (
      <div className="bg-white font-sans text-[#344B58]">
        <section className="bg-[#0B1F2B] text-white">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-10 sm:pb-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <Pr
                to="/services"
                onNavigate={t}
                className="inline-flex items-center gap-2 typo-meta text-white/70 hover:text-white min-h-[44px]"
              >
                <Ra className="w-4 h-4" />
                {' All capabilities'}
              </Pr>
              <div className="max-w-3xl space-y-5 mt-6">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-px bg-[#9CC3F5]" />
                  <span className="typo-eyebrow text-[#9CC3F5]">
                    {'Capability '}
                    {String(n + 1).padStart(2, '0')}
                  </span>
                </div>
                <h1 className="typo-h1 text-white typo-width-h1 text-balance">{e.title}</h1>
                <p className="typo-intro text-white/80 typo-width-intro">{e.tagline}</p>
              </div>
            </div>
            <div className="lg:col-span-5">
              <Lu id={e.id} eager className="aspect-[16/10]" />
            </div>
          </div>
        </section>
        <nav
          aria-label="On this page"
          className="sticky top-[72px] z-30 bg-white/95 backdrop-blur border-b border-[#E5E7EB]"
        >
          <ul className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex gap-6 overflow-x-auto whitespace-nowrap">
            {[
              ['overview', 'Overview'],
              ['services', 'Our services'],
              ['receive', 'What you receive'],
              ['how', 'How it runs'],
              ['contact', 'Contact'],
            ].map(([o, l]) => (
              <li key={o}>
                <a
                  href={`#${o}`}
                  onClick={(c) => {
                    var u;
                    (c.preventDefault(),
                      (u = document.getElementById(o)) == null ||
                        u.scrollIntoView({
                          behavior: 'smooth',
                          block: 'start',
                        }));
                  }}
                  className="typo-meta text-[#112B3A] hover:text-[#0057C2] inline-flex items-center min-h-[48px]"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <section
          id="overview"
          className="scroll-mt-32 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14"
        >
          <div className="lg:col-span-7 space-y-8">
            <p className="font-serif text-[22px] sm:text-[26px] leading-snug text-[#112B3A]">{e.summary}</p>
            <div className="border-l-2 border-[#0057C2] pl-6 space-y-2">
              <div className="typo-eyebrow text-[#0057C2]">The issue</div>
              <p className="typo-body text-[#344B58]">{e.problemSolved}</p>
            </div>
          </div>
          <aside className="lg:col-span-5">
            <dl className="border-t-2 border-[#112B3A] divide-y divide-[#E5E7EB]">
              {e.metrics.map((o) => (
                <div className="py-4 flex justify-between gap-6" key={o.label}>
                  <dt className="typo-meta text-[#4F6270]">{o.label}</dt>
                  <dd className="typo-card-heading text-[#112B3A] text-right">{o.value}</dd>
                </div>
              ))}
              <div className="py-4">
                <dt className="typo-meta text-[#4F6270] mb-2">Suited to</dt>
                <dd>
                  <ul className="typo-card-desc text-[#344B58] space-y-1">
                    {e.idealFor.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </aside>
        </section>
        {C_r && (
          <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-12">
            <div className="max-w-4xl">
              <C_r n="1" />
            </div>
          </section>
        )}
        <section id="services" className="scroll-mt-32 bg-[#F5F3EF]">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-10">
            <C_zu s={e} />
            <Ou s={e} />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <h2 className="lg:col-span-4 typo-h3 text-[#112B3A]">What changes</h2>
              <ul className="lg:col-span-8 divide-y divide-[#CFC9BF] border-t border-[#112B3A]">
                {(e.outcomes || []).map((o) => (
                  <li className="py-3 typo-card-desc text-[#344B58]" key={o}>
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-10">
          <div id="receive" className="scroll-mt-32 space-y-6">
            <h2 className="typo-h2 text-[#112B3A]">What you receive</h2>
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
              {e.deliverables.map((o) => (
                <li className="border-t-2 border-[#112B3A] pt-4 space-y-1.5" key={o.title}>
                  <h3 className="typo-card-heading text-[#112B3A]">{o.title}</h3>
                  <p className="typo-card-desc text-[#344B58]">{o.description}</p>
                </li>
              ))}
            </ol>
          </div>
          <div id="how" className="scroll-mt-32 space-y-6">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="typo-h2 text-[#112B3A]">How the work runs</h2>
              <span className="typo-meta text-[#4F6270]">Typical phases</span>
            </div>
            <Wu s={e} />
          </div>
          {s.length > 0 && (
            <div className="space-y-6">
              <h2 className="typo-h2 text-[#112B3A]">Related insights</h2>
              <ul className="border-t border-[#E5E7EB]">
                {s.map((o) => (
                  <li className="border-b border-[#E5E7EB]" key={o.id}>
                    <Pr
                      to={`/insights/${o.slug}`}
                      onNavigate={t}
                      className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 py-5"
                    >
                      <span className="typo-h3 text-[#112B3A] group-hover:text-[#0057C2] transition-colors">
                        {o.title}
                      </span>
                      <span className="typo-meta text-[#4F6270] shrink-0">{o.readingTime}</span>
                    </Pr>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 space-y-10">
          <div
            id="contact"
            className="scroll-mt-32 bg-[#112B3A] p-8 sm:p-12 text-white flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <h2 className="typo-h3 text-white max-w-xl">
              {'Discuss '}
              {e.id === 'hr-services' ? 'your HR, payroll or compliance needs' : 'this capability'}
              {' with us.'}
            </h2>
            <Pr
              to="/contact"
              onNavigate={t}
              className="px-7 py-3.5 typo-btn bg-[#0057C2] text-white hover:bg-white hover:text-[#112B3A] transition-colors inline-flex items-center gap-2 self-start md:self-auto"
            >
              <span>Contact us</span>
              <C_ee className="w-4 h-4" />
            </Pr>
          </div>
          <div>
            <div className="typo-eyebrow text-[#4F6270] mb-3">Other capabilities</div>
            <ul className="flex flex-wrap gap-3">
              {i.map((o) => (
                <li key={o.id}>
                  <Pr
                    to={`/services/${o.slug}`}
                    onNavigate={t}
                    className="group typo-meta text-[#112B3A] border border-[#DDE3E8] bg-white hover:border-[#0057C2] hover:text-[#0057C2] hover:bg-[#EEF4FC] px-4 inline-flex items-center gap-2 min-h-[44px] transition-colors"
                  >
                    <Lu id={o.id} className="!w-7 !h-7 rounded-full shrink-0" />
                    <span className="whitespace-nowrap">{o.title}</span>
                  </Pr>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    );
  },
  Me = 'JDS Advisory LLP',
  $f = 'https://www.jdsadvisoryllp.com',
  Br =
    'JDS Advisory LLP, Advisory & Consultants, Ahmedabad: Virtual CFO and finance advisory, HR and payroll services, direct tax, GST and regulatory advice, and technology-led finance and accounting operations for clients in India and abroad.';
function Uf(e) {
  var r, s, i;
  const t = e.pathname,
    n = e.searchParams.get('tab') || t.split('/')[2];
  return t.startsWith('/services')
    ? ((r = W.find((o) => o.slug === n)) == null ? void 0 : r.tagline) || Br
    : t.startsWith('/industries') || t.startsWith('/sectors')
      ? ((s = or.find((o) => o.slug === n)) == null ? void 0 : s.tagline) || Br
      : (t.startsWith('/insights') && ((i = _t.find((o) => o.slug === n)) == null ? void 0 : i.abstract)) ||
        PAGE_DESCRIPTIONS[t] ||
        Br;
}
const PAGE_DESCRIPTIONS = {
  '/services':
    'Services of JDS Advisory LLP, Ahmedabad: Virtual CFO, finance and accounting operations, treasury and working capital, controllership and reporting, finance transformation, HR and payroll services, and tax and regulatory advisory.',
  '/industries':
    'Industries JDS Advisory LLP works with: manufacturing and engineering, infrastructure and energy, pharmaceuticals, consumer products and distribution, and growing multi-entity businesses.',
  '/approach':
    'How JDS Advisory LLP runs an engagement: diagnose, prioritise, implement with your team and hand over documented processes, with a partner leading the work.',
  '/insights':
    'Insights from JDS Advisory LLP on cash and working capital, month-end reporting, Virtual CFO support, due diligence and IPO readiness.',
  '/about':
    'About JDS Advisory LLP, an advisory and consulting firm in Memnagar, Ahmedabad, led by Rakesh Darji, offering finance, tax, compliance and HR services in India and abroad.',
  '/contact':
    'Contact JDS Advisory LLP, Memnagar, Ahmedabad. Call +91 93773 84031 or email info@jdsadvisoryllp.com to discuss finance, tax, HR or payroll support.',
  '/privacy': 'Privacy notice of JDS Advisory LLP: what personal data the website receives and how it is used.',
  '/terms': 'Terms of use and disclaimer for the JDS Advisory LLP website.',
};
function Vf(e) {
  var s;
  ((document.title = Hf(e)),
    (s = document.querySelector('meta[name="description"]')) == null || s.setAttribute('content', Uf(e)));
  let t = document.querySelector('link[rel="canonical"]');
  t || ((t = document.createElement('link')), (t.rel = 'canonical'), document.head.appendChild(t));
  const n = e.searchParams.get('tab'),
    r = n && W.some((i) => i.slug === n) ? n : null;
  const canonicalPath = r ? `/services/${r}` : e.pathname === '' ? '/' : e.pathname;
  t.href = $f + (canonicalPath === '/' ? '/' : `${canonicalPath.replace(/\/$/, '')}/`);
  // Keep social-sharing tags in step with the page being viewed.
  const meta = (attr, key, value) => {
    const el = document.querySelector(`meta[${attr}="${key}"]`);
    el && el.setAttribute('content', value);
  };
  (meta('property', 'og:title', document.title),
    meta('property', 'og:description', Uf(e)),
    meta('property', 'og:url', t.href),
    meta('name', 'twitter:title', document.title),
    meta('name', 'twitter:description', Uf(e)));
}
function Hf(e) {
  const t = e.pathname;
  if (t === '/' || t === '') return `${Me} | Advisory & Consultants`;
  if (t.startsWith('/services')) {
    const r = e.searchParams.get('tab') || t.split('/')[2],
      s = W.find((i) => i.slug === r);
    return s ? `${s.title} | ${Me}` : `Services | ${Me}`;
  }
  if (t.startsWith('/industries') || t.startsWith('/sectors')) {
    const r = t.split('/')[2],
      s = or.find((i) => i.slug === r);
    return s ? `${s.name} | ${Me}` : r ? `Page not found | ${Me}` : `Industries | ${Me}`;
  }
  if (t.startsWith('/insights')) {
    const r = t.split('/')[2],
      s = _t.find((i) => i.slug === r);
    return s ? `${s.title} | ${Me}` : r ? `Page not found | ${Me}` : `Insights | ${Me}`;
  }
  const n = {
    '/approach': 'Our approach',
    '/about': 'About us',
    '/contact': 'Contact',
    '/privacy': 'Privacy notice',
    '/terms': 'Terms of use and disclaimer',
  };
  return n[t] ? `${n[t]} | ${Me}` : `Page not found | ${Me}`;
}
/* Location object for build-time pre-rendering of a given path (no window available). */
function ssrLocation(path) {
  const [pathname, query = ''] = path.split('?');
  const search = query ? `?${query}` : '';
  return { pathname, search, hash: '', searchParams: new URLSearchParams(search) };
}
function us() {
  if (typeof window > 'u')
    return {
      pathname: '/',
      search: '',
      hash: '',
      searchParams: new URLSearchParams(),
    };
  const { pathname: e, search: t, hash: n } = window.location;
  if (n.startsWith('#/')) {
    const s = n.slice(1),
      i = s.indexOf('?');
    let o = i !== -1 ? s.slice(0, i) : s;
    const l = i !== -1 ? s.slice(i) : '';
    return (
      o.startsWith('/') || (o = '/' + o),
      (o = o.replace(/\/+/g, '/')),
      o.length > 1 && o.endsWith('/') && (o = o.slice(0, -1)),
      {
        pathname: o,
        search: l,
        hash: n,
        searchParams: new URLSearchParams(l),
      }
    );
  }
  let r = (e || '/').replace(/\/+/g, '/');
  if (
    (r.length > 1 && r.endsWith('/') && (r = r.slice(0, -1)),
    typeof window < 'u' && window.history && e !== r)
  )
    try {
      window.history.replaceState(window.history.state, '', r + (t || '') + (n || ''));
    } catch {}
  return {
    pathname: r,
    search: t || '',
    hash: n || '',
    searchParams: new URLSearchParams(t),
  };
}
function Qf({ ssrPath } = {}) {
  const [e, t] = D.useState(() => (ssrPath ? ssrLocation(ssrPath) : us()));
  D.useEffect(() => {
    const i = () => {
      t(us());
    };
    return (
      window.addEventListener('popstate', i),
      window.addEventListener('hashchange', i),
      () => {
        (window.removeEventListener('popstate', i), window.removeEventListener('hashchange', i));
      }
    );
  }, []);
  const n = D.useCallback((i, o = !1) => {
      const l = i.startsWith('/') ? i : `/${i}`;
      (window.location.hash.startsWith('#/')
        ? o
          ? window.location.replace(`#${l}`)
          : (window.location.hash = l)
        : o
          ? window.history.replaceState({}, '', l)
          : window.history.pushState({}, '', l),
        t(us()),
        window.scrollTo({
          top: 0,
          behavior: 'smooth',
        }));
    }, []),
    r = ci.useRef(e.pathname);
  D.useEffect(() => {
    var i;
    (Vf(e),
      r.current !== e.pathname &&
        ((r.current = e.pathname),
        (i = document.getElementById('main')) == null ||
          i.focus({
            preventScroll: !0,
          })));
  }, [e]);
  const s = () => {
    const { pathname: i } = e;
    if (i === '/' || i === '') return <C_vf onNavigate={n} />;
    if (i === '/services' || i.startsWith('/services/')) {
      let o = e.searchParams.get('tab') || void 0;
      if (!o && i.startsWith('/services/')) {
        const u = i.split('/');
        u.length > 2 && u[2] && (o = u[2]);
      }
      const l = i.startsWith('/services/') ? i.split('/')[2] : void 0,
        c = l ? W.find((u) => u.slug === l) : void 0;
      return c && !e.searchParams.get('tab') ? (
        <Wf service={c} onNavigate={n} key={c.id} />
      ) : (
        <C_jf onNavigate={n} selectedTab={o} />
      );
    }
    if (
      i === '/industries' ||
      i.startsWith('/industries/') ||
      i === '/sectors' ||
      i.startsWith('/sectors/')
    ) {
      let o;
      const l = i.startsWith('/industries/')
        ? '/industries/'
        : i.startsWith('/sectors/')
          ? '/sectors/'
          : null;
      return l && ((o = i.slice(l.length)), !or.some((c) => c.slug === o)) ? (
        <C_cs onNavigate={n} />
      ) : (
        <Nf onNavigate={n} selectedSectorSlug={o} />
      );
    }
    if (i === '/approach' || i === '/approach/') return <Ef onNavigate={n} />;
    if (i === '/insights' || i.startsWith('/insights/')) {
      let o;
      if (i.startsWith('/insights/')) {
        const l = i.split('/');
        if (l.length > 2 && l[2] && ((o = l[2]), !_t.some((c) => c.slug === o)))
          return <C_cs onNavigate={n} />;
      }
      return <Tf onNavigate={n} selectedArticleSlug={o} />;
    }
    return i === '/about' || i === '/about/' ? (
      <If onNavigate={n} />
    ) : i === '/contact' || i === '/contact/' ? (
      <Df onNavigate={n} />
    ) : i === '/privacy' || i === '/privacy/' ? (
      <C__f onNavigate={n} />
    ) : i === '/terms' ? (
      <C_zf onNavigate={n} />
    ) : (
      <C_cs onNavigate={n} />
    );
  };
  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-[#344B58] selection:bg-[#0057C2] selection:text-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-white focus:text-[#112B3A] focus:ring-2 focus:ring-[#0057C2]"
      >
        Skip to main content
      </a>
      <C_hf currentPath={e.pathname} onNavigate={n} />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {s()}
      </main>
      <C_ff onNavigate={n} />
      <BackToTop />
      <a
        href="tel:+919377384031"
        className="lg:hidden fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#0057C2] text-white shadow-lg shadow-[#0B1F2B]/30 flex items-center justify-center hover:bg-[#112B3A] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0057C2]"
        aria-label="Call JDS Advisory LLP on +91 93773 84031"
      >
        <Du className="w-6 h-6" aria-hidden="true" />
      </a>
    </div>
  );
}

export default Qf;

/* Used by scripts/prerender.mjs to build per-page HTML, titles, descriptions and the sitemap. */
export const SEO = {
  site: $f,
  name: Me,
  services: W.map((x) => x.slug),
  industries: or.map((x) => x.slug),
  articles: _t.map((x) => x.slug),
  title: (path) => Hf(ssrLocation(path)),
  description: (path) => Uf(ssrLocation(path)),
};
