import { useEffect, useMemo, useState } from 'react';
import { Button, Card, Footer, Form, Header } from './components';
import {
  CATEGORIES,
  CATEGORY_TONES,
  FEEDBACK_FORM_FIELDS,
  INITIAL_FEEDBACK,
  INITIAL_ITEMS,
  ITEM_FORM_FIELDS,
} from './data/initialData';
import './App.css';

const BUTTON_VARIANTS = ['primary', 'secondary', 'outline', 'danger', 'ghost'];
const BUTTON_SIZES = ['sm', 'md', 'lg'];

export default function App() {
  const [theme, setTheme] = useState('light');
  const [activeTab, setActiveTab] = useState('cards');

  // Dynamic card list state
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyFeatured, setOnlyFeatured] = useState(false);

  // Create / Edit Form state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Button Lab state
  const [btnVariant, setBtnVariant] = useState('primary');
  const [btnSize, setBtnSize] = useState('md');
  const [btnDisabled, setBtnDisabled] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);
  const [btnFullWidth, setBtnFullWidth] = useState(false);
  const [btnClicks, setBtnClicks] = useState(0);

  // Feedback form submissions state (reusing the same Form & Card components)
  const [feedbackList, setFeedbackList] = useState(INITIAL_FEEDBACK);

  // Status banner state
  const [notice, setNotice] = useState('');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(''), 3500);
    return () => clearTimeout(timer);
  }, [notice]);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (onlyFeatured && !item.featured) return false;
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.subtitle?.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    });
  }, [items, selectedCategory, searchQuery, onlyFeatured]);

  const totalLikes = useMemo(
    () => items.reduce((sum, item) => sum + item.likes, 0),
    [items],
  );
  const featuredCount = useMemo(
    () => items.filter((item) => item.featured).length,
    [items],
  );

  const navItems = useMemo(
    () => [
      { id: 'cards', label: 'Card Board', badge: items.length },
      { id: 'buttons', label: 'Button Lab', badge: btnClicks > 0 ? btnClicks : null },
      { id: 'feedback', label: 'Feedback Form', badge: feedbackList.length },
    ],
    [items.length, btnClicks, feedbackList.length],
  );

  const footerLinks = useMemo(
    () => [
      { label: 'Card Board', onClick: () => setActiveTab('cards') },
      { label: 'Button Lab', onClick: () => setActiveTab('buttons') },
      { label: 'Feedback Form', onClick: () => setActiveTab('feedback') },
    ],
    [],
  );

  function handleSaveItem(values) {
    if (editingItem) {
      setItems((prev) =>
        prev.map((item) =>
          item.id === editingItem.id
            ? {
                ...item,
                title: values.title.trim(),
                subtitle: values.subtitle?.trim() || '',
                description: values.description.trim(),
                category: values.category,
                level: values.level,
                duration: values.duration?.trim() || '15 min',
                featured: Boolean(values.featured),
              }
            : item,
        ),
      );
      setNotice(`Updated "${values.title.trim()}" card.`);
    } else {
      const newItem = {
        id: `item-${Date.now()}`,
        title: values.title.trim(),
        subtitle: values.subtitle?.trim() || '',
        description: values.description.trim(),
        category: values.category,
        level: values.level,
        duration: values.duration?.trim() || '15 min',
        likes: 0,
        featured: Boolean(values.featured),
      };
      setItems((prev) => [newItem, ...prev]);
      setSelectedCategory('All');
      setOnlyFeatured(false);
      setNotice(`Added "${newItem.title}" to the board.`);
    }

    setEditingItem(null);
    setIsFormOpen(false);
  }

  function handleStartCreate() {
    setEditingItem(null);
    setIsFormOpen(true);
  }

  function handleStartEdit(item) {
    setEditingItem(item);
    setIsFormOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleDeleteItem(id) {
    const target = items.find((item) => item.id === id);
    setItems((prev) => prev.filter((item) => item.id !== id));
    if (editingItem?.id === id) {
      setEditingItem(null);
      setIsFormOpen(false);
    }
    if (target) {
      setNotice(`Removed "${target.title}".`);
    }
  }

  function handleLikeItem(id) {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, likes: item.likes + 1 } : item)),
    );
  }

  function handleToggleFeatured(id) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, featured: !item.featured } : item,
      ),
    );
  }

  function handleClearFilters() {
    setSelectedCategory('All');
    setSearchQuery('');
    setOnlyFeatured(false);
  }

  function handleFeedbackSubmit(values) {
    const entry = {
      id: `fb-${Date.now()}`,
      name: values.name.trim(),
      email: values.email.trim(),
      topic: values.topic,
      message: values.message.trim(),
      subscribe: Boolean(values.subscribe),
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setFeedbackList((prev) => [entry, ...prev]);
    setNotice(`Thanks, ${entry.name}! Feedback rendered as a new Card.`);
  }

  const buttonCodePreview = `<Button\n  variant="${btnVariant}"\n  size="${btnSize}"${btnDisabled ? '\n  disabled' : ''}${btnLoading ? '\n  loading' : ''}${btnFullWidth ? '\n  fullWidth' : ''}\n  onClick={() => setClicks((c) => c + 1)}\n>\n  Clicked ${btnClicks} ${btnClicks === 1 ? 'time' : 'times'}\n</Button>`;

  return (
    <>
      <Header
        title="React Components Practice"
        subtitle="5 reusable components driven by props & state"
        logo="RC"
        navItems={navItems}
        activeNav={activeTab}
        onNavChange={setActiveTab}
        actions={
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
          >
            {theme === 'light' ? 'Dark mode' : 'Light mode'}
          </Button>
        }
      />

      <main className="container app-main">
        {notice && (
          <div className="toast" role="status">
            <span>{notice}</span>
            <Button variant="ghost" size="sm" onClick={() => setNotice('')}>
              Dismiss
            </Button>
          </div>
        )}

        {activeTab === 'cards' && (
          <section aria-label="Dynamic card board">
            <div className="hero">
              <div>
                <p className="hero__eyebrow">Header &middot; Footer &middot; Card &middot; Button &middot; Form</p>
                <h2 className="hero__title">Dynamic Component Board</h2>
                <p className="hero__desc">
                  Add, edit, filter, like, or feature cards below. Every UI piece uses the same
                  five reusable components wired to React state through props and callbacks.
                </p>
              </div>
              <Button
                variant={isFormOpen && !editingItem ? 'secondary' : 'primary'}
                size="md"
                onClick={
                  isFormOpen && !editingItem
                    ? () => setIsFormOpen(false)
                    : handleStartCreate
                }
              >
                {isFormOpen && !editingItem ? 'Close Form' : '+ Add Card'}
              </Button>
            </div>

            <div className="stats-grid">
              <Card title="Total Cards" badge="State" badgeTone="indigo">
                <div className="stat-value">{items.length}</div>
              </Card>
              <Card title="Visible Now" badge="Derived" badgeTone="emerald">
                <div className="stat-value">{filteredItems.length}</div>
              </Card>
              <Card title="Featured" badge="Props" badgeTone="amber">
                <div className="stat-value">{featuredCount}</div>
              </Card>
              <Card title="Total Likes" badge="Events" badgeTone="rose">
                <div className="stat-value">{totalLikes}</div>
              </Card>
            </div>

            {isFormOpen && (
              <div className="form-panel">
                <Form
                  title={editingItem ? `Edit Card: ${editingItem.title}` : 'Create a New Card'}
                  description={
                    editingItem
                      ? 'Modifying initialValues prop updates this reusable Form for editing.'
                      : 'Fill in the dynamic fields below to append a new Card to state.'
                  }
                  fields={ITEM_FORM_FIELDS}
                  initialValues={editingItem}
                  submitLabel={editingItem ? 'Save Changes' : 'Add Card'}
                  onSubmit={handleSaveItem}
                  onCancel={() => {
                    setEditingItem(null);
                    setIsFormOpen(false);
                  }}
                />
              </div>
            )}

            <div className="toolbar">
              <div className="chip-group" role="group" aria-label="Filter cards by category">
                {CATEGORIES.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>

              <div className="toolbar__right">
                <input
                  type="search"
                  className="search-input"
                  placeholder="Search cards..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search cards"
                />
                <Button
                  variant={onlyFeatured ? 'outline' : 'ghost'}
                  size="sm"
                  onClick={() => setOnlyFeatured((prev) => !prev)}
                >
                  {onlyFeatured ? 'Featured: On' : 'Featured only'}
                </Button>
              </div>
            </div>

            {filteredItems.length === 0 ? (
              <Card className="empty-state" title="No matching cards">
                <p className="card__description">
                  Try clearing your search filter or add a new card to see dynamic rendering in action.
                </p>
                <div className="empty-state__actions">
                  <Button variant="secondary" size="sm" onClick={handleClearFilters}>
                    Reset Filters
                  </Button>
                  <Button variant="primary" size="sm" onClick={handleStartCreate}>
                    Add Card
                  </Button>
                </div>
              </Card>
            ) : (
              <div className="card-grid">
                {filteredItems.map((item) => (
                  <Card
                    key={item.id}
                    title={item.title}
                    subtitle={item.subtitle}
                    description={item.description}
                    badge={item.category}
                    badgeTone={CATEGORY_TONES[item.category] || 'slate'}
                    featured={item.featured}
                    metadata={[
                      { label: 'Level', value: item.level },
                      { label: 'Time', value: item.duration },
                      { label: 'Likes', value: item.likes },
                    ]}
                    footer={
                      <>
                        <div className="card-actions">
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => handleLikeItem(item.id)}
                          >
                            Like ({item.likes})
                          </Button>
                          <Button
                            variant={item.featured ? 'outline' : 'ghost'}
                            size="sm"
                            onClick={() => handleToggleFeatured(item.id)}
                          >
                            {item.featured ? 'Unfeature' : 'Feature'}
                          </Button>
                        </div>
                        <div className="card-actions">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleStartEdit(item)}
                          >
                            Edit
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => handleDeleteItem(item.id)}
                          >
                            Delete
                          </Button>
                        </div>
                      </>
                    }
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === 'buttons' && (
          <section aria-label="Button component playground">
            <div className="hero">
              <div>
                <p className="hero__eyebrow">Reusable Component Lab</p>
                <h2 className="hero__title">Button Props &amp; Variants</h2>
                <p className="hero__desc">
                  Toggle props in real time to see how one Button component adapts its appearance,
                  size, loading indicator, and click handler dynamically.
                </p>
              </div>
              <Button variant="secondary" size="sm" onClick={() => setBtnClicks(0)}>
                Reset Counter
              </Button>
            </div>

            <div className="lab-layout">
              <Card
                title="Live Preview"
                badge={btnVariant}
                badgeTone="indigo"
                metadata={[
                  { label: 'Size', value: btnSize },
                  { label: 'Clicks', value: btnClicks },
                  { label: 'Disabled', value: btnDisabled || btnLoading ? 'Yes' : 'No' },
                ]}
              >
                <div className="lab-preview">
                  <Button
                    variant={btnVariant}
                    size={btnSize}
                    disabled={btnDisabled}
                    loading={btnLoading}
                    fullWidth={btnFullWidth}
                    onClick={() => setBtnClicks((c) => c + 1)}
                  >
                    Clicked {btnClicks} {btnClicks === 1 ? 'time' : 'times'}
                  </Button>
                </div>
                <pre className="code-snippet">
                  <code>{buttonCodePreview}</code>
                </pre>
              </Card>

              <Card title="Configure Props" badge="Interactive" badgeTone="emerald">
                <div className="control-group">
                  <span className="control-label">Variant</span>
                  <div className="chip-group">
                    {BUTTON_VARIANTS.map((variant) => (
                      <Button
                        key={variant}
                        variant={btnVariant === variant ? 'primary' : 'secondary'}
                        size="sm"
                        onClick={() => setBtnVariant(variant)}
                      >
                        {variant}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="control-group">
                  <span className="control-label">Size</span>
                  <div className="chip-group">
                    {BUTTON_SIZES.map((size) => (
                      <Button
                        key={size}
                        variant={btnSize === size ? 'primary' : 'secondary'}
                        size="sm"
                        onClick={() => setBtnSize(size)}
                      >
                        {size}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="control-group">
                  <span className="control-label">Boolean Props</span>
                  <div className="toggle-row">
                    <label className="toggle-item">
                      <input
                        type="checkbox"
                        checked={btnDisabled}
                        onChange={(e) => setBtnDisabled(e.target.checked)}
                      />
                      disabled
                    </label>
                    <label className="toggle-item">
                      <input
                        type="checkbox"
                        checked={btnLoading}
                        onChange={(e) => setBtnLoading(e.target.checked)}
                      />
                      loading
                    </label>
                    <label className="toggle-item">
                      <input
                        type="checkbox"
                        checked={btnFullWidth}
                        onChange={(e) => setBtnFullWidth(e.target.checked)}
                      />
                      fullWidth
                    </label>
                  </div>
                </div>
              </Card>
            </div>

            <Card title="All Button Variants Side by Side" badge="Reference" badgeTone="slate">
              <div className="variant-showcase">
                {BUTTON_VARIANTS.map((variant) => (
                  <Button
                    key={variant}
                    variant={variant}
                    onClick={() => {
                      setBtnVariant(variant);
                      setBtnClicks((c) => c + 1);
                    }}
                  >
                    {variant}
                  </Button>
                ))}
                <Button variant="primary" loading>
                  Saving...
                </Button>
              </div>
            </Card>
          </section>
        )}

        {activeTab === 'feedback' && (
          <section aria-label="Reusable feedback form">
            <div className="hero">
              <div>
                <p className="hero__eyebrow">Same Form Component, Different Schema</p>
                <h2 className="hero__title">Dynamic Feedback Form</h2>
                <p className="hero__desc">
                  This view passes a completely different <code>fields</code> array to the exact
                  same <code>Form</code> component, validating inputs and rendering each submission
                  as a reusable <code>Card</code>.
                </p>
              </div>
            </div>

            <div className="feedback-layout">
              <Form
                title="Share Practice Notes"
                description="All fields are rendered dynamically from FEEDBACK_FORM_FIELDS."
                fields={FEEDBACK_FORM_FIELDS}
                submitLabel="Submit Feedback"
                onSubmit={handleFeedbackSubmit}
              />

              <div>
                <h3 className="section-heading">
                  Submitted Notes ({feedbackList.length})
                </h3>
                <div className="feedback-list">
                  {feedbackList.map((entry) => (
                    <Card
                      key={entry.id}
                      title={entry.name}
                      subtitle={entry.email}
                      description={entry.message}
                      badge={`Favorite: ${entry.topic}`}
                      badgeTone="indigo"
                      metadata={[
                        { label: 'Submitted', value: entry.submittedAt },
                        { label: 'Updates', value: entry.subscribe ? 'Subscribed' : 'No' },
                      ]}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer
        brandName="React Components Practice"
        description="Built with 5 reusable components (Header, Footer, Card, Button, Form) demonstrating props, state, composition, and conditional rendering."
        links={footerLinks}
        meta={`${items.length} cards • ${totalLikes} likes • ${theme} theme`}
        showBackToTop
      />
    </>
  );
}
