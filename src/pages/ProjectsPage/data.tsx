import { Link } from 'react-router-dom';
import type { Step } from '@/components/common/StepList';
import { contactRoute, ROUTES } from '@/constants/routes';
import type { FaqItem } from '@/types';

/**
 * "The portfolio by category" figures from the design. They total the projects that are
 * not sample data (sample entries are still listed above, as designed).
 */
export const CATEGORY_TOTALS = [
  { label: 'Open Land', projects: 2, capacity: '430 MW', output: '770M kWh/yr', share: 100, color: '#08A635' },
  { label: 'Battery Storage', projects: 3, capacity: '110 MW + 150 MW solar', output: '740 MWh storage', share: 25.6, color: '#FF9404' },
  { label: 'Agrivoltaics', projects: 2, capacity: '95 MW', output: '1,420 acres', share: 22.1, color: '#2FBF55' },
  { label: 'Industrial Building', projects: 3, capacity: '11.1 MW', output: '16.3M kWh/yr', share: 2.6, color: '#067A27' },
  { label: 'Office Building', projects: 2, capacity: '1.68 MW', output: '1.8M kWh/yr + 120 homes', share: 1.5, color: '#3DBF5F' },
];

/** Table order in the design differs from the chart order. */
export const TABLE_ORDER = ['Industrial Building', 'Office Building', 'Open Land', 'Agrivoltaics', 'Battery Storage'];

export const LIFECYCLE: Step[] = [
  { icon: 'search', title: 'Development', text: 'Site assessment, land and resource studies, and approvals.' },
  { icon: 'helmet', title: 'Construction', text: 'Engineering, procurement and installation on site.' },
  { icon: 'bolt', title: 'Commissioning', text: 'Testing, grid or client connection, and handover.' },
  { icon: 'spark', title: 'Operations', text: 'Monitoring, maintenance and reporting for decades of operation.' },
];

export const PROJECTS_FAQ: FaqItem[] = [
  {
    question: 'Which states are these projects in?',
    answer: 'Tamil Nadu, Maharashtra, Karnataka, Delhi NCR, Telangana, Gujarat and Rajasthan.',
  },
  {
    question: 'Can I buy power from a specific project?',
    answer: (
      <>
        Tell us your requirement through the <Link to={contactRoute('buy')}>enquiry form</Link> and we will match supply to your needs.
      </>
    ),
  },
  {
    question: 'I have a site. Can it become a project?',
    answer: (
      <>
        Yes. Industrial roofs, office roofs, open land and farmland can all host solar. <Link to={ROUTES.contact}>Contact us</Link> about
        your site.
      </>
    ),
  },
];
