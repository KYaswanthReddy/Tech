import { useEffect, useMemo, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSearch from './components/HeroSearch';
import FilterSidebar from './components/FilterSidebar';
import ActiveFilters from './components/ActiveFilters';
import SpotlightCard from './components/SpotlightCard';
import OpportunityCard from './components/OpportunityCard';
import OpportunityListRow from './components/OpportunityListRow';
import SkeletonGrid from './components/SkeletonGrid';
import EmptyState from './components/EmptyState';
import DetailDrawer from './components/DetailDrawer';
import OpportunityModal from './components/OpportunityModal';
import TrackerBoard from './components/TrackerBoard';
import ToastStack from './components/ToastStack';
import Footer from './components/Footer';
import { fetchHealth } from './services/opportunitiesApi';
import { useTheme } from './hooks/useTheme';
import { useToast } from './hooks/useToast';
import { useOpportunities } from './hooks/useOpportunities';
import { useTracker } from './hooks/useTracker';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { toasts, pushToast, dismissToast } = useToast();
  const [activeTab, setActiveTab] = useState('explore');
  const [viewMode, setViewMode] = useState('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [health, setHealth] = useState(null);
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingOpportunity, setEditingOpportunity] = useState(null);
  const searchInputRef = useRef(null);

  const {
    filters,
    updateFilter,
    resetFilters,
    opportunities,
    allOpportunities,
    stats,
    loading,
    refreshStats,
    addOpportunity,
    editOpportunity,
    removeOpportunity,
    upvoteOpportunity,
  } = useOpportunities(pushToast);

  const {
    tracks,
    trackMap,
    setOpportunityTrack,
    deleteOpportunityTrack,
    toggleSave,
    dropLocalTrack,
  } = useTracker(pushToast, refreshStats);

  useEffect(() => {
    fetchHealth().then(setHealth).catch(() => {});
  }, []);

  useEffect(() => {
    const overlayOpen = Boolean(selectedOpportunity) || modalOpen || mobileFiltersOpen;
    const prevOverflow = document.body.style.overflow;
    if (overlayOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedOpportunity, modalOpen, mobileFiltersOpen]);

  useEffect(() => {
    const onKeyDown = (event) => {
      const targetTag = event.target?.tagName?.toLowerCase();
      const isTyping = targetTag === 'input' || targetTag === 'textarea' || targetTag === 'select';

      if (event.key === 'Escape') {
        setSelectedOpportunity(null);
        setModalOpen(false);
        setEditingOpportunity(null);
        setMobileFiltersOpen(false);
        return;
      }
      if (!isTyping && event.key === '/') {
        event.preventDefault();
        setActiveTab('explore');
        searchInputRef.current?.focus();
      }
      if (!isTyping && event.key.toLowerCase() === 'n' && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        setEditingOpportunity(null);
        setModalOpen(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.type !== 'All') count += 1;
    if (filters.workMode !== 'All') count += 1;
    if (filters.domain !== 'All') count += 1;
    if (filters.batch !== 'All') count += 1;
    if (filters.verifiedOnly) count += 1;
    if (filters.closingSoon) count += 1;
    if (!filters.hideExpired) count += 1;
    if (filters.search.trim()) count += 1;
    return count;
  }, [filters]);

  const spotlight = useMemo(() => {
    if (activeFilterCount > 0 || loading) return null;
    return opportunities.find((item) => item.featured) || null;
  }, [activeFilterCount, loading, opportunities]);

  const feedItems = useMemo(() => {
    if (!spotlight) return opportunities;
    return opportunities.filter((item) => item.id !== spotlight.id);
  }, [opportunities, spotlight]);

  const handleOpenNew = () => {
    setEditingOpportunity(null);
    setModalOpen(true);
  };

  const handleSaveModal = async (payload) => {
    if (editingOpportunity) {
      const updated = await editOpportunity(editingOpportunity.id, payload);
      setSelectedOpportunity((prev) => (prev?.id === updated.id ? updated : prev));
      setEditingOpportunity(null);
      return;
    }
    await addOpportunity(payload);
  };

  const handleEditFromDrawer = (opportunity) => {
    setSelectedOpportunity(null);
    setEditingOpportunity(opportunity);
    setModalOpen(true);
  };

  const handleDeleteFromDrawer = async (id) => {
    await removeOpportunity(id);
    dropLocalTrack(id);
  };

  const handleVote = async (id) => {
    const updated = await upvoteOpportunity(id);
    if (updated) {
      setSelectedOpportunity((prev) => (prev?.id === id ? updated : prev));
    }
  };

  const handleCopyLink = async (opportunity) => {
    try {
      await navigator.clipboard.writeText(opportunity.applyUrl);
      pushToast('Application link copied!', 'info');
    } catch {
      pushToast('Could not access clipboard.', 'error');
    }
  };

  return (
    <>
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        trackedCount={tracks.length}
        health={health}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenComposer={handleOpenNew}
      />

      {activeTab === 'explore' ? (
        <main>
          <HeroSearch
            searchInputRef={searchInputRef}
            filters={filters}
            onFilterChange={updateFilter}
            onResetFilters={resetFilters}
            stats={stats}
            loading={loading}
          />

          <section className="container workspace">
            <FilterSidebar
              filters={filters}
              onFilterChange={updateFilter}
              onResetFilters={resetFilters}
              activeCount={activeFilterCount}
              mobileOpen={mobileFiltersOpen}
              onCloseMobile={() => setMobileFiltersOpen(false)}
            />

            <div>
              <div className="feed-header">
                <div className="feed-title">
                  <h2>Opportunities</h2>
                  <span className="feed-count">
                    {loading ? 'Loading...' : `${opportunities.length} matching`}
                  </span>
                </div>

                <div className="feed-controls">
                  <button
                    type="button"
                    className="btn btn-sm mobile-filter-btn"
                    onClick={() => setMobileFiltersOpen(true)}
                  >
                    Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
                  </button>
                  <div className="segmented" role="group" aria-label="View layout">
                    <button
                      type="button"
                      className={viewMode === 'grid' ? 'active' : ''}
                      onClick={() => setViewMode('grid')}
                    >
                      Grid
                    </button>
                    <button
                      type="button"
                      className={viewMode === 'list' ? 'active' : ''}
                      onClick={() => setViewMode('list')}
                    >
                      List
                    </button>
                  </div>
                </div>
              </div>

              <ActiveFilters
                filters={filters}
                onFilterChange={updateFilter}
                onResetFilters={resetFilters}
              />

              {spotlight && (
                <SpotlightCard
                  opportunity={spotlight}
                  savedStage={trackMap[spotlight.id]?.stage}
                  onSelect={setSelectedOpportunity}
                  onToggleSave={toggleSave}
                />
              )}

              {loading ? (
                <SkeletonGrid count={6} />
              ) : opportunities.length === 0 ? (
                <EmptyState onReset={resetFilters} onCreate={handleOpenNew} />
              ) : feedItems.length === 0 ? null : viewMode === 'grid' ? (
                <div className="card-grid">
                  {feedItems.map((item) => (
                    <OpportunityCard
                      key={item.id}
                      opportunity={item}
                      savedStage={trackMap[item.id]?.stage}
                      onSelect={setSelectedOpportunity}
                      onToggleSave={toggleSave}
                      onVoteHelpful={handleVote}
                    />
                  ))}
                </div>
              ) : (
                <div className="list-stack">
                  {feedItems.map((item) => (
                    <OpportunityListRow
                      key={item.id}
                      opportunity={item}
                      savedStage={trackMap[item.id]?.stage}
                      onSelect={setSelectedOpportunity}
                      onToggleSave={toggleSave}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        </main>
      ) : (
        <main>
          <TrackerBoard
            opportunities={allOpportunities}
            tracks={tracks}
            onSelectOpportunity={setSelectedOpportunity}
            onChangeStage={setOpportunityTrack}
            onRemoveTrack={deleteOpportunityTrack}
            onExplore={() => setActiveTab('explore')}
          />
        </main>
      )}

      <Footer />

      {selectedOpportunity && (
        <DetailDrawer
          opportunity={selectedOpportunity}
          track={trackMap[selectedOpportunity.id]}
          onClose={() => setSelectedOpportunity(null)}
          onEdit={handleEditFromDrawer}
          onDelete={handleDeleteFromDrawer}
          onVoteHelpful={handleVote}
          onSaveTrack={setOpportunityTrack}
          onRemoveTrack={deleteOpportunityTrack}
          onCopyLink={handleCopyLink}
        />
      )}

      {modalOpen && (
        <OpportunityModal
          initialData={editingOpportunity}
          onClose={() => {
            setModalOpen(false);
            setEditingOpportunity(null);
          }}
          onSubmit={handleSaveModal}
        />
      )}

      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </>
  );
}
