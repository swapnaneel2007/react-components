export const CATEGORIES = ['All', 'Props', 'State', 'Events', 'Forms'];

export const CATEGORY_TONES = {
  Props: 'indigo',
  State: 'emerald',
  Events: 'amber',
  Forms: 'rose',
};

export const INITIAL_ITEMS = [
  {
    id: 'item-1',
    title: 'Passing Dynamic Props',
    subtitle: 'One-way data flow',
    description:
      'Configure reusable Header, Card, Button, and Footer components with props so each instance displays different content and styles without duplicating JSX.',
    category: 'Props',
    level: 'Beginner',
    duration: '15 min',
    likes: 12,
    featured: true,
  },
  {
    id: 'item-2',
    title: 'Managing UI State',
    subtitle: 'useState & derived values',
    description:
      'Track active navigation tabs, theme mode, search filters, and card interactions in parent state while letting React re-render only what changes.',
    category: 'State',
    level: 'Beginner',
    duration: '20 min',
    likes: 19,
    featured: false,
  },
  {
    id: 'item-3',
    title: 'Callback Event Handlers',
    subtitle: 'Child-to-parent updates',
    description:
      'Lift state upward by passing event callbacks like onNavChange, onClick, and onSubmit into child components to keep state predictable.',
    category: 'Events',
    level: 'Intermediate',
    duration: '18 min',
    likes: 9,
    featured: false,
  },
  {
    id: 'item-4',
    title: 'Schema-Driven Forms',
    subtitle: 'Controlled inputs & validation',
    description:
      'Render text, select, textarea, and checkbox fields dynamically from a config array so one Form component can power both item creation and feedback.',
    category: 'Forms',
    level: 'Intermediate',
    duration: '25 min',
    likes: 14,
    featured: true,
  },
];

export const ITEM_FORM_FIELDS = [
  {
    name: 'title',
    label: 'Card Title',
    type: 'text',
    placeholder: 'e.g., Conditional Rendering Patterns',
    required: true,
    minLength: 3,
  },
  {
    name: 'subtitle',
    label: 'Subtitle',
    type: 'text',
    placeholder: 'e.g., Ternary & short-circuit JSX',
  },
  {
    name: 'category',
    label: 'Category',
    type: 'select',
    required: true,
    placeholder: 'Choose a category',
    options: ['Props', 'State', 'Events', 'Forms'],
  },
  {
    name: 'level',
    label: 'Difficulty',
    type: 'select',
    required: true,
    defaultValue: 'Beginner',
    options: ['Beginner', 'Intermediate', 'Advanced'],
  },
  {
    name: 'duration',
    label: 'Estimated Time',
    type: 'text',
    placeholder: 'e.g., 15 min',
    defaultValue: '15 min',
  },
  {
    name: 'description',
    label: 'Description',
    type: 'textarea',
    placeholder: 'Describe what this component practice card covers...',
    required: true,
    minLength: 10,
    rows: 3,
    fullWidth: true,
  },
  {
    name: 'featured',
    label: 'Highlight as a featured card',
    type: 'checkbox',
    fullWidth: true,
  },
];

export const FEEDBACK_FORM_FIELDS = [
  {
    name: 'name',
    label: 'Your Name',
    type: 'text',
    placeholder: 'Jane Doe',
    required: true,
    minLength: 2,
  },
  {
    name: 'email',
    label: 'Email Address',
    type: 'email',
    placeholder: 'jane@example.com',
    required: true,
  },
  {
    name: 'topic',
    label: 'Favorite Component',
    type: 'select',
    required: true,
    placeholder: 'Select a component',
    fullWidth: true,
    options: ['Header', 'Footer', 'Card', 'Button', 'Form'],
  },
  {
    name: 'message',
    label: 'Notes or Feedback',
    type: 'textarea',
    placeholder: 'Share what you practiced or would like to try next...',
    required: true,
    minLength: 8,
    rows: 4,
    fullWidth: true,
  },
  {
    name: 'subscribe',
    label: 'Keep me updated with more React practice exercises',
    type: 'checkbox',
    fullWidth: true,
  },
];

export const INITIAL_FEEDBACK = [
  {
    id: 'fb-1',
    name: 'Alex Rivera',
    email: 'alex@example.com',
    topic: 'Form',
    message: 'Reusing the same Form component for both creating cards and submitting feedback made props click immediately.',
    subscribe: true,
    submittedAt: 'Sample entry',
  },
];
