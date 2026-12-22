import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Eye,
  EyeOff,
  FolderKanban,
  Inbox,
  Loader2,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  Settings,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useFirebase } from '../contexts/FirebaseContext';
import { isQuotaExceededError } from '../lib/firebase';
import {
  createProject,
  createTeamMember,
  deleteEnquiry,
  deleteProject,
  deleteTeamMember,
  isValidSafeOptionalUrl,
  listAllEnquiries,
  listAllProjects,
  listAllTeamMembers,
  saveContactSettings,
  updateEnquiryStatus,
  updateProject,
  updateTeamMember,
  VALIDATION_LIMITS,
  type EnquiryRecord,
  type EnquiryStatus,
  type ManagedProject,
  type ManagedProjectInput,
  type ManagedTeamMember,
  type ManagedTeamMemberInput,
  type PublicContactSettings,
} from '../lib/siteRepository';

interface AdminPageProps {
  onNavigate: (to: string) => void;
}

type AdminTab = 'enquiries' | 'projects' | 'team' | 'settings';

const STATUS_BADGE: Record<EnquiryStatus, string> = {
  new: 'bg-[#EDF2FF] text-[#1D4ED8] border-[#C7D6FE]',
  reviewing: 'bg-[#E6F7F1] text-[#0F7659] border-[#B5E6D6]',
  replied: 'bg-[#20B486] text-[#101A2C] border-[#101A2C]',
  archived: 'bg-[#F1F5F9] text-[#475467] border-[#CBD5E1]',
};

const EMPTY_PROJECT_FORM: ManagedProjectInput = {
  name: '',
  industry: '',
  challenge: '',
  approach: '',
  solution: '',
  outcomes: '',
  technologies: [],
  imageUrl: '',
  imageAlt: '',
  status: 'draft',
};

const EMPTY_TEAM_FORM: ManagedTeamMemberInput = {
  name: '',
  role: '',
  bio: '',
  imageUrl: '',
  imageAlt: '',
  status: 'draft',
};

const EMPTY_SETTINGS_FORM: PublicContactSettings = {
  email: '',
  phone: '',
  location: '',
  linkedinUrl: '',
  githubUrl: '',
  xUrl: '',
};

function formatTimestamp(date: Date | null): string {
  if (!date) return 'Just now';
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getFriendlyError(error: unknown): string {
  if (isQuotaExceededError(error)) {
    return 'Daily database quota has been reached. Quota resets at midnight Pacific.';
  }
  const msg = error instanceof Error ? error.message : String(error);
  if (msg.toLowerCase().includes('popup-closed')) {
    return 'Sign-in popup was closed before completing.';
  }
  return 'Could not complete that action. Please check permissions and try again.';
}

export function AdminPage({ onNavigate }: AdminPageProps) {
  const {
    user,
    authReady,
    isAdmin,
    adminCheckLoading,
    signInWithGoogle,
    signOutUser,
    contactSettings,
    refreshPublicData,
  } = useFirebase();

  const [activeTab, setActiveTab] = useState<AdminTab>('enquiries');
  const [loadingData, setLoadingData] = useState(false);
  const [actionMessage, setActionMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [enquiryFilter, setEnquiryFilter] = useState<'all' | EnquiryStatus>('all');
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<{
    kind: 'enquiry' | 'project' | 'team';
    id: string;
  } | null>(null);

  const [projects, setProjects] = useState<ManagedProject[]>([]);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectFormOpen, setProjectFormOpen] = useState(false);
  const [projectForm, setProjectForm] =
    useState<ManagedProjectInput>(EMPTY_PROJECT_FORM);
  const [techInput, setTechInput] = useState('');

  const [team, setTeam] = useState<ManagedTeamMember[]>([]);
  const [editingTeamId, setEditingTeamId] = useState<string | null>(null);
  const [teamFormOpen, setTeamFormOpen] = useState(false);
  const [teamForm, setTeamForm] =
    useState<ManagedTeamMemberInput>(EMPTY_TEAM_FORM);

  const [settingsForm, setSettingsForm] =
    useState<PublicContactSettings>(EMPTY_SETTINGS_FORM);
  const [saving, setSaving] = useState(false);

  const showToast = (type: 'success' | 'error', text: string) => {
    setActionMessage({ type, text });
    if (type === 'success') {
      window.setTimeout(() => {
        setActionMessage((prev) => (prev?.text === text ? null : prev));
      }, 3200);
    }
  };

  const loadAdminData = useCallback(async () => {
    if (!authReady || !isAdmin) return;
    setLoadingData(true);
    try {
      const [enqList, projList, teamList] = await Promise.all([
        listAllEnquiries(),
        listAllProjects(),
        listAllTeamMembers(),
      ]);
      setEnquiries(enqList);
      setNoteDrafts(
        Object.fromEntries(enqList.map((e) => [e.id, e.adminNote || '']))
      );
      setProjects(projList);
      setTeam(teamList);
    } catch (error) {
      showToast('error', getFriendlyError(error));
    } finally {
      setLoadingData(false);
    }
  }, [authReady, isAdmin]);

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadAdminData();
    }
  }, [authReady, isAdmin, loadAdminData]);

  useEffect(() => {
    if (contactSettings) {
      setSettingsForm({
        email: contactSettings.email,
        phone: contactSettings.phone,
        location: contactSettings.location,
        linkedinUrl: contactSettings.linkedinUrl,
        githubUrl: contactSettings.githubUrl,
        xUrl: contactSettings.xUrl,
      });
    }
  }, [contactSettings]);

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (error) {
      setAuthError(getFriendlyError(error));
    }
  };

  const handleCopyEnquiry = async (enquiry: EnquiryRecord) => {
    const text = [
      `SOLVLABS Enquiry (${enquiry.id})`,
      `Name: ${enquiry.name}`,
      `Email: ${enquiry.email}`,
      enquiry.company ? `Organization: ${enquiry.company}` : null,
      enquiry.role ? `Role: ${enquiry.role}` : null,
      `Topic: ${enquiry.helpTopic}`,
      enquiry.budget ? `Budget: ${enquiry.budget}` : null,
      enquiry.timeline ? `Timeline: ${enquiry.timeline}` : null,
      '',
      enquiry.description,
    ]
      .filter(Boolean)
      .join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(enquiry.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      showToast('error', 'Clipboard copy was blocked by the browser.');
    }
  };

  const handleSaveEnquiry = async (
    enquiry: EnquiryRecord,
    nextStatus: EnquiryStatus
  ) => {
    setSaving(true);
    try {
      const note = noteDrafts[enquiry.id] ?? enquiry.adminNote ?? '';
      await updateEnquiryStatus(enquiry.id, nextStatus, note);
      setEnquiries((prev) =>
        prev.map((item) =>
          item.id === enquiry.id
            ? { ...item, status: nextStatus, adminNote: note }
            : item
        )
      );
      showToast('success', 'Enquiry updated.');
    } catch (error) {
      showToast('error', getFriendlyError(error));
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!confirmDelete) return;
    setSaving(true);
    try {
      if (confirmDelete.kind === 'enquiry') {
        await deleteEnquiry(confirmDelete.id);
        setEnquiries((prev) => prev.filter((e) => e.id !== confirmDelete.id));
        showToast('success', 'Enquiry deleted.');
      } else if (confirmDelete.kind === 'project') {
        await deleteProject(confirmDelete.id);
        setProjects((prev) => prev.filter((p) => p.id !== confirmDelete.id));
        await refreshPublicData();
        showToast('success', 'Project deleted.');
      } else {
        await deleteTeamMember(confirmDelete.id);
        setTeam((prev) => prev.filter((m) => m.id !== confirmDelete.id));
        await refreshPublicData();
        showToast('success', 'Team profile deleted.');
      }
      setConfirmDelete(null);
    } catch (error) {
      showToast('error', getFriendlyError(error));
    } finally {
      setSaving(false);
    }
  };

  const handleSubmitProject = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!user) return;
    if (
      !projectForm.name.trim() ||
      !projectForm.challenge.trim() ||
      !projectForm.approach.trim() ||
      !projectForm.solution.trim() ||
      !projectForm.outcomes.trim()
    ) {
      showToast('error', 'Please fill in all required project fields.');
      return;
    }
    if (
      !isValidSafeOptionalUrl(
        projectForm.imageUrl,
        VALIDATION_LIMITS.project.imageUrlMax
      )
    ) {
      showToast('error', 'Project image URL must start with https:// or be empty.');
      return;
    }

    const payload: ManagedProjectInput = {
      ...projectForm,
      technologies: techInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, VALIDATION_LIMITS.project.maxTechTags),
    };

    setSaving(true);
    try {
      if (editingProjectId) {
        await updateProject(editingProjectId, payload);
        showToast('success', 'Project updated.');
      } else {
        await createProject(payload, user.uid);
        showToast('success', 'Project added.');
      }
      setProjectFormOpen(false);
      setEditingProjectId(null);
      setProjectForm(EMPTY_PROJECT_FORM);
      setTechInput('');
      await Promise.all([loadAdminData(), refreshPublicData()]);
    } catch (error) {
      showToast('error', getFriendlyError(error));
    } finally {
      setSaving(false);
    }
  };

  const handleToggleProjectPublish = async (project: ManagedProject) => {
    setSaving(true);
    try {
      await updateProject(project.id, {
        name: project.name,
        industry: project.industry || '',
        challenge: project.challenge,
        approach: project.approach,
        solution: project.solution,
        outcomes: project.outcomes,
        technologies: project.technologies,
        imageUrl: project.imageUrl,
        imageAlt: project.imageAlt,
        status: project.status === 'published' ? 'draft' : 'published',
      });
      await Promise.all([loadAdminData(), refreshPublicData()]);
      showToast(
        'success',
        project.status === 'published'
          ? 'Project moved to draft.'
          : 'Project published live.'
      );
    } catch (error) {
      showToast('error', getFriendlyError(error));
    } finally {
      setSaving(false);
    }
  };

  const handleSubmitTeam = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!user) return;
    if (!teamForm.name.trim() || !teamForm.role.trim() || !teamForm.bio.trim()) {
      showToast('error', 'Please fill in name, role, and bio.');
      return;
    }
    if (
      !isValidSafeOptionalUrl(
        teamForm.imageUrl,
        VALIDATION_LIMITS.team.imageUrlMax
      )
    ) {
      showToast('error', 'Portrait URL must start with https:// or be empty.');
      return;
    }
    setSaving(true);
    try {
      if (editingTeamId) {
        await updateTeamMember(editingTeamId, teamForm);
        showToast('success', 'Team profile updated.');
      } else {
        await createTeamMember(teamForm, user.uid);
        showToast('success', 'Team profile added.');
      }
      setTeamFormOpen(false);
      setEditingTeamId(null);
      setTeamForm(EMPTY_TEAM_FORM);
      await Promise.all([loadAdminData(), refreshPublicData()]);
    } catch (error) {
      showToast('error', getFriendlyError(error));
    } finally {
      setSaving(false);
    }
  };

  const handleToggleTeamPublish = async (member: ManagedTeamMember) => {
    setSaving(true);
    try {
      await updateTeamMember(member.id, {
        name: member.name,
        role: member.role,
        bio: member.bio,
        imageUrl: member.imageUrl,
        imageAlt: member.imageAlt,
        status: member.status === 'published' ? 'draft' : 'published',
      });
      await Promise.all([loadAdminData(), refreshPublicData()]);
      showToast(
        'success',
        member.status === 'published'
          ? 'Profile moved to draft.'
          : 'Profile published live.'
      );
    } catch (error) {
      showToast('error', getFriendlyError(error));
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSettings = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!user) return;
    const trimmedEmail = settingsForm.email.trim();
    if (
      trimmedEmail &&
      !VALIDATION_LIMITS.emailPattern.test(trimmedEmail)
    ) {
      showToast('error', 'Please enter a valid contact email or leave it blank.');
      return;
    }
    for (const [label, url] of [
      ['LinkedIn URL', settingsForm.linkedinUrl],
      ['GitHub URL', settingsForm.githubUrl],
      ['X URL', settingsForm.xUrl],
    ] as const) {
      if (
        !isValidSafeOptionalUrl(
          url,
          VALIDATION_LIMITS.contactSettings.socialUrlMax
        )
      ) {
        showToast('error', `${label} must start with https:// or be empty.`);
        return;
      }
    }
    setSaving(true);
    try {
      await saveContactSettings(settingsForm, user.uid);
      await refreshPublicData();
      showToast('success', 'Public contact settings saved.');
    } catch (error) {
      showToast('error', getFriendlyError(error));
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full rounded-xl bg-white border border-[#D5DCE8] hover:border-[#98A2B3] focus:border-[#20B486] focus:ring-2 focus:ring-[#20B486]/20 focus:outline-none px-4 py-2.5 text-sm text-[#101A2C] placeholder:text-[#98A2B3]';

  const filteredEnquiries =
    enquiryFilter === 'all'
      ? enquiries
      : enquiries.filter((item) => item.status === enquiryFilter);

  const newCount = enquiries.filter((e) => e.status === 'new').length;

  return (
    <div className="page-enter">
      {/* Header Band */}
      <section className="relative py-12 sm:py-16 border-b border-[#E4E8F0] bg-[#F8F9FC]">
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0F7659] mb-2">
                Protected Console
              </p>
              <h1 className="font-display font-bold text-[#101A2C] text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] tracking-[-0.03em]">
                SOLVLABS Admin
              </h1>
            </div>
            {user && (
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-medium text-[#475467] bg-white border border-[#D8DFEC] rounded-full px-3.5 py-1.5">
                  {user.email}
                </span>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => void loadAdminData()}
                    disabled={loadingData}
                    className="studio-pill-btn px-4 py-2 min-h-[38px] text-xs gap-1.5 cursor-pointer disabled:opacity-60"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                    Refresh
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#101A2C] hover:bg-[#1B2942] text-white text-xs font-semibold px-4 py-2 min-h-[38px] transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white min-h-[55vh]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          {!authReady || adminCheckLoading ? (
            <div className="flex items-center justify-center py-24 text-[#475467] gap-3">
              <Loader2 className="w-5 h-5 animate-spin text-[#20B486]" aria-hidden="true" />
              <span className="text-sm font-medium">Checking access…</span>
            </div>
          ) : !user ? (
            <div className="max-w-md mx-auto rounded-3xl bg-[#F8F9FC] border border-[#D8DFEC] p-8 sm:p-10 text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#101A2C] text-[#6EE7C4] flex items-center justify-center mx-auto mb-5">
                <ShieldCheck className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="font-display font-bold text-[#101A2C] text-2xl tracking-[-0.02em] mb-3">
                Administrator Sign-In
              </h2>
              <p className="text-sm text-[#475467] leading-[1.6] mb-6">
                Sign in with an authorized Google account to review contact
                enquiries and publish verified projects, team profiles, and
                public contact details.
              </p>
              {authError && (
                <p className="mb-4 text-xs font-medium text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-xl px-4 py-2.5">
                  {authError}
                </p>
              )}
              <button
                type="button"
                onClick={() => void handleGoogleSignIn()}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#20B486] hover:bg-[#29C494] text-[#101A2C] text-sm font-semibold px-6 py-3.5 min-h-[46px] transition-colors cursor-pointer"
              >
                Sign in with Google
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="mt-4 text-xs font-semibold text-[#667085] hover:text-[#101A2C] underline underline-offset-4 cursor-pointer"
              >
                Back to website
              </button>
            </div>
          ) : !isAdmin ? (
            <div className="max-w-md mx-auto rounded-3xl bg-[#FEF2F2] border border-[#FECACA] p-8 text-center">
              <AlertCircle className="w-8 h-8 text-[#DC2626] mx-auto mb-4" aria-hidden="true" />
              <h2 className="font-display font-bold text-[#101A2C] text-xl mb-2">
                Admin access required
              </h2>
              <p className="text-sm text-[#7F1D1D] leading-[1.6] mb-6">
                Your signed-in account ({user.email}) is not authorized to view
                SOLVLABS enquiries or edit site records.
              </p>
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="rounded-full bg-[#101A2C] text-white text-sm font-semibold px-6 py-2.5 min-h-[42px] cursor-pointer"
              >
                Sign out
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Toast feedback */}
              {actionMessage && (
                <div
                  role={actionMessage.type === 'error' ? 'alert' : 'status'}
                  className={`rounded-2xl border px-4 py-3 text-sm font-medium flex items-center justify-between gap-3 ${
                    actionMessage.type === 'error'
                      ? 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
                      : 'bg-[#E6F7F1] border-[#B5E6D6] text-[#0F7659]'
                  }`}
                >
                  <span>{actionMessage.text}</span>
                  <button
                    type="button"
                    aria-label="Dismiss message"
                    onClick={() => setActionMessage(null)}
                    className="p-1 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Navigation Tabs */}
              <div
                role="tablist"
                aria-label="Admin sections"
                className="flex flex-wrap gap-2 border-b border-[#E4E8F0] pb-4"
              >
                {[
                  {
                    id: 'enquiries' as const,
                    label: newCount > 0 ? `Enquiries (${newCount} new)` : 'Enquiries',
                    Icon: Inbox,
                  },
                  {
                    id: 'projects' as const,
                    label: `Projects (${projects.length})`,
                    Icon: FolderKanban,
                  },
                  {
                    id: 'team' as const,
                    label: `Team (${team.length})`,
                    Icon: Users,
                  },
                  {
                    id: 'settings' as const,
                    label: 'Contact Details',
                    Icon: Settings,
                  },
                ].map(({ id, label, Icon }) => {
                  const selected = activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        setActiveTab(id);
                        setConfirmDelete(null);
                      }}
                      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 min-h-[42px] text-sm font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#101A2C] text-white'
                          : 'bg-[#F8F9FC] text-[#475467] border border-[#E4E8F0] hover:border-[#101A2C] hover:text-[#101A2C]'
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* ---------------- Enquiries Tab ---------------- */}
              {activeTab === 'enquiries' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center gap-2">
                    {(['all', 'new', 'reviewing', 'replied', 'archived'] as const).map(
                      (status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setEnquiryFilter(status)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize border transition-colors cursor-pointer ${
                            enquiryFilter === status
                              ? 'bg-[#20B486] border-[#101A2C] text-[#101A2C]'
                              : 'bg-white border-[#D8DFEC] text-[#475467] hover:border-[#101A2C]'
                          }`}
                        >
                          {status}
                        </button>
                      )
                    )}
                  </div>

                  {loadingData && enquiries.length === 0 ? (
                    <div className="py-12 text-center text-sm text-[#667085]">
                      Loading enquiries…
                    </div>
                  ) : filteredEnquiries.length === 0 ? (
                    <div className="rounded-3xl bg-[#F8F9FC] border border-[#E4E8F0] p-10 text-center text-sm text-[#667085]">
                      No enquiries match this filter yet.
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {filteredEnquiries.map((enquiry) => (
                        <article
                          key={enquiry.id}
                          className="rounded-3xl bg-[#F8F9FC] border border-[#D8DFEC] p-6 sm:p-7 space-y-5"
                        >
                          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                            <div>
                              <div className="flex flex-wrap items-center gap-2.5 mb-2">
                                <h2 className="font-display font-bold text-[#101A2C] text-xl">
                                  {enquiry.name}
                                </h2>
                                <span
                                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${STATUS_BADGE[enquiry.status]}`}
                                >
                                  {enquiry.status}
                                </span>
                                <span className="text-xs font-medium text-[#0F7659] bg-[#E6F7F1] rounded-full px-2.5 py-0.5">
                                  {enquiry.helpTopic}
                                </span>
                              </div>
                              <p className="text-sm text-[#475467]">
                                <a
                                  href={`mailto:${enquiry.email}`}
                                  className="font-medium text-[#1D4ED8] hover:underline"
                                >
                                  {enquiry.email}
                                </a>
                                {enquiry.company && ` · ${enquiry.company}`}
                                {enquiry.role && ` (${enquiry.role})`}
                              </p>
                              <p className="text-xs text-[#667085] mt-1">
                                Submitted {formatTimestamp(enquiry.createdAt)}
                                {enquiry.budget && ` · Budget: ${enquiry.budget}`}
                                {enquiry.timeline && ` · Timeline: ${enquiry.timeline}`}
                              </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => void handleCopyEnquiry(enquiry)}
                                className="studio-pill-btn px-3.5 py-1.5 min-h-[36px] text-xs gap-1.5 cursor-pointer"
                              >
                                {copiedId === enquiry.id ? (
                                  <>
                                    <Check className="w-3.5 h-3.5" />
                                    Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" />
                                    Copy brief
                                  </>
                                )}
                              </button>
                              {confirmDelete?.kind === 'enquiry' &&
                              confirmDelete.id === enquiry.id ? (
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => void handleConfirmDelete()}
                                    disabled={saving}
                                    className="rounded-full bg-[#DC2626] text-white text-xs font-semibold px-3 py-1.5 min-h-[36px] cursor-pointer"
                                  >
                                    Confirm
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDelete(null)}
                                    className="rounded-full bg-white border border-[#D8DFEC] text-[#475467] text-xs font-semibold px-3 py-1.5 min-h-[36px] cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setConfirmDelete({
                                      kind: 'enquiry',
                                      id: enquiry.id,
                                    })
                                  }
                                  aria-label={`Delete enquiry from ${enquiry.name}`}
                                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#FECACA] bg-white text-[#DC2626] hover:bg-[#FEF2F2] cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                                </button>
                              )}
                            </div>
                          </div>

                          <p className="text-sm sm:text-[15px] text-[#101A2C] leading-[1.65] bg-white border border-[#E4E8F0] rounded-2xl p-4 whitespace-pre-wrap">
                            {enquiry.description}
                          </p>

                          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                            <div className="md:col-span-6">
                              <label
                                htmlFor={`note-${enquiry.id}`}
                                className="block text-xs font-semibold text-[#475467] mb-1"
                              >
                                Internal note
                              </label>
                              <input
                                id={`note-${enquiry.id}`}
                                type="text"
                                maxLength={VALIDATION_LIMITS.enquiry.adminNoteMax}
                                value={noteDrafts[enquiry.id] ?? ''}
                                onChange={(e) =>
                                  setNoteDrafts((prev) => ({
                                    ...prev,
                                    [enquiry.id]: e.target.value,
                                  }))
                                }
                                placeholder="Add follow-up notes…"
                                className={inputClass}
                              />
                            </div>
                            <div className="md:col-span-3">
                              <label
                                htmlFor={`status-${enquiry.id}`}
                                className="block text-xs font-semibold text-[#475467] mb-1"
                              >
                                Status
                              </label>
                              <select
                                id={`status-${enquiry.id}`}
                                value={enquiry.status}
                                onChange={(e) =>
                                  void handleSaveEnquiry(
                                    enquiry,
                                    e.target.value as EnquiryStatus
                                  )
                                }
                                className={inputClass}
                              >
                                <option value="new">New</option>
                                <option value="reviewing">Reviewing</option>
                                <option value="replied">Replied</option>
                                <option value="archived">Archived</option>
                              </select>
                            </div>
                            <div className="md:col-span-3">
                              <button
                                type="button"
                                disabled={saving}
                                onClick={() =>
                                  void handleSaveEnquiry(enquiry, enquiry.status)
                                }
                                className="w-full rounded-full bg-[#101A2C] hover:bg-[#20B486] hover:text-[#101A2C] text-white text-xs font-semibold px-4 py-2.5 min-h-[42px] transition-colors cursor-pointer disabled:opacity-60"
                              >
                                Save note
                              </button>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ---------------- Projects Tab ---------------- */}
              {activeTab === 'projects' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm text-[#475467]">
                      Published projects appear live on Home and Projects.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProjectId(null);
                        setProjectForm(EMPTY_PROJECT_FORM);
                        setTechInput('');
                        setProjectFormOpen(true);
                      }}
                      className="inline-flex items-center gap-2 rounded-full bg-[#20B486] hover:bg-[#29C494] text-[#101A2C] text-sm font-semibold px-5 py-2.5 min-h-[42px] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      Add project
                    </button>
                  </div>

                  {projectFormOpen && (
                    <form
                      onSubmit={(e) => void handleSubmitProject(e)}
                      className="rounded-3xl bg-[#F8F9FC] border border-[#D8DFEC] p-6 sm:p-8 space-y-5"
                    >
                      <h2 className="font-display font-bold text-[#101A2C] text-xl">
                        {editingProjectId ? 'Edit project' : 'New verified project'}
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#101A2C] mb-1">
                            Project name *
                          </label>
                          <input
                            type="text"
                            required
                            maxLength={VALIDATION_LIMITS.project.nameMax}
                            value={projectForm.name}
                            onChange={(e) =>
                              setProjectForm((p) => ({ ...p, name: e.target.value }))
                            }
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#101A2C] mb-1">
                            Industry (optional)
                          </label>
                          <input
                            type="text"
                            maxLength={VALIDATION_LIMITS.project.industryMax}
                            value={projectForm.industry}
                            onChange={(e) =>
                              setProjectForm((p) => ({
                                ...p,
                                industry: e.target.value,
                              }))
                            }
                            className={inputClass}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {(['challenge', 'approach', 'solution', 'outcomes'] as const).map(
                          (field) => (
                            <div key={field}>
                              <label className="block text-xs font-semibold text-[#101A2C] capitalize mb-1">
                                {field} *
                              </label>
                              <textarea
                                required
                                rows={3}
                                maxLength={VALIDATION_LIMITS.project.textMax}
                                value={projectForm[field]}
                                onChange={(e) =>
                                  setProjectForm((p) => ({
                                    ...p,
                                    [field]: e.target.value,
                                  }))
                                }
                                className={inputClass}
                              />
                            </div>
                          )
                        )}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#101A2C] mb-1">
                            Technologies (comma-separated)
                          </label>
                          <input
                            type="text"
                            value={techInput}
                            onChange={(e) => setTechInput(e.target.value)}
                            placeholder="React, TypeScript, Firebase"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#101A2C] mb-1">
                            Image URL (https://)
                          </label>
                          <input
                            type="url"
                            maxLength={VALIDATION_LIMITS.project.imageUrlMax}
                            value={projectForm.imageUrl}
                            onChange={(e) =>
                              setProjectForm((p) => ({
                                ...p,
                                imageUrl: e.target.value,
                              }))
                            }
                            placeholder="https://..."
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#101A2C] mb-1">
                            Status
                          </label>
                          <select
                            value={projectForm.status}
                            onChange={(e) =>
                              setProjectForm((p) => ({
                                ...p,
                                status: e.target.value as 'draft' | 'published',
                              }))
                            }
                            className={inputClass}
                          >
                            <option value="draft">Draft (hidden)</option>
                            <option value="published">Published (live)</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#101A2C] mb-1">
                          Image alt text
                        </label>
                        <input
                          type="text"
                          maxLength={VALIDATION_LIMITS.project.imageAltMax}
                          value={projectForm.imageAlt}
                          onChange={(e) =>
                            setProjectForm((p) => ({
                              ...p,
                              imageAlt: e.target.value,
                            }))
                          }
                          className={inputClass}
                        />
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <button
                          type="submit"
                          disabled={saving}
                          className="rounded-full bg-[#101A2C] hover:bg-[#20B486] hover:text-[#101A2C] text-white text-sm font-semibold px-6 py-2.5 min-h-[42px] cursor-pointer disabled:opacity-60"
                        >
                          {editingProjectId ? 'Save changes' : 'Create project'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setProjectFormOpen(false);
                            setEditingProjectId(null);
                          }}
                          className="studio-pill-btn px-5 py-2.5 min-h-[42px] text-sm cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}

                  {projects.length === 0 ? (
                    <div className="rounded-3xl bg-[#F8F9FC] border border-[#E4E8F0] p-10 text-center text-sm text-[#667085]">
                      No verified projects added yet. Until you publish one, the
                      public site shows illustrative solution examples.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {projects.map((project) => (
                        <article
                          key={project.id}
                          className="rounded-3xl bg-[#F8F9FC] border border-[#D8DFEC] p-6 flex flex-col justify-between gap-4"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-3 mb-2">
                              <h3 className="font-display font-bold text-[#101A2C] text-lg">
                                {project.name}
                              </h3>
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize shrink-0 ${
                                  project.status === 'published'
                                    ? 'bg-[#E6F7F1] text-[#0F7659]'
                                    : 'bg-[#EDF2FF] text-[#1D4ED8]'
                                }`}
                              >
                                {project.status}
                              </span>
                            </div>
                            <p className="text-sm text-[#475467] line-clamp-3">
                              {project.solution}
                            </p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#E4E8F0]">
                            <button
                              type="button"
                              onClick={() => void handleToggleProjectPublish(project)}
                              className="studio-pill-btn px-3.5 py-1.5 min-h-[36px] text-xs gap-1.5 cursor-pointer"
                            >
                              {project.status === 'published' ? (
                                <>
                                  <EyeOff className="w-3.5 h-3.5" /> Unpublish
                                </>
                              ) : (
                                <>
                                  <Eye className="w-3.5 h-3.5" /> Publish
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingProjectId(project.id);
                                setProjectForm({
                                  name: project.name,
                                  industry: project.industry || '',
                                  challenge: project.challenge,
                                  approach: project.approach,
                                  solution: project.solution,
                                  outcomes: project.outcomes,
                                  technologies: project.technologies,
                                  imageUrl: project.imageUrl,
                                  imageAlt: project.imageAlt,
                                  status: project.status,
                                });
                                setTechInput(project.technologies.join(', '));
                                setProjectFormOpen(true);
                              }}
                              className="studio-pill-btn px-3.5 py-1.5 min-h-[36px] text-xs gap-1.5 cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" /> Edit
                            </button>
                            {confirmDelete?.kind === 'project' &&
                            confirmDelete.id === project.id ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => void handleConfirmDelete()}
                                  className="rounded-full bg-[#DC2626] text-white text-xs font-semibold px-3 py-1.5 min-h-[36px] cursor-pointer"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDelete(null)}
                                  className="rounded-full bg-white border border-[#D8DFEC] text-[#475467] text-xs font-semibold px-3 py-1.5 min-h-[36px] cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  setConfirmDelete({
                                    kind: 'project',
                                    id: project.id,
                                  })
                                }
                                aria-label={`Delete ${project.name}`}
                                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#FECACA] bg-white text-[#DC2626] hover:bg-[#FEF2F2] ml-auto cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ---------------- Team Tab ---------------- */}
              {activeTab === 'team' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm text-[#475467]">
                      Published profiles appear live on the Team page.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingTeamId(null);
                        setTeamForm(EMPTY_TEAM_FORM);
                        setTeamFormOpen(true);
                      }}
                      className="inline-flex items-center gap-2 rounded-full bg-[#20B486] hover:bg-[#29C494] text-[#101A2C] text-sm font-semibold px-5 py-2.5 min-h-[42px] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      Add member
                    </button>
                  </div>

                  {teamFormOpen && (
                    <form
                      onSubmit={(e) => void handleSubmitTeam(e)}
                      className="rounded-3xl bg-[#F8F9FC] border border-[#D8DFEC] p-6 sm:p-8 space-y-5"
                    >
                      <h2 className="font-display font-bold text-[#101A2C] text-xl">
                        {editingTeamId ? 'Edit team profile' : 'New team profile'}
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#101A2C] mb-1">
                            Full name *
                          </label>
                          <input
                            type="text"
                            required
                            maxLength={VALIDATION_LIMITS.team.nameMax}
                            value={teamForm.name}
                            onChange={(e) =>
                              setTeamForm((m) => ({ ...m, name: e.target.value }))
                            }
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#101A2C] mb-1">
                            Role *
                          </label>
                          <input
                            type="text"
                            required
                            maxLength={VALIDATION_LIMITS.team.roleMax}
                            value={teamForm.role}
                            onChange={(e) =>
                              setTeamForm((m) => ({ ...m, role: e.target.value }))
                            }
                            className={inputClass}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#101A2C] mb-1">
                          Bio *
                        </label>
                        <textarea
                          required
                          rows={3}
                          maxLength={VALIDATION_LIMITS.team.bioMax}
                          value={teamForm.bio}
                          onChange={(e) =>
                            setTeamForm((m) => ({ ...m, bio: e.target.value }))
                          }
                          className={inputClass}
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#101A2C] mb-1">
                            Portrait URL (https://)
                          </label>
                          <input
                            type="url"
                            maxLength={VALIDATION_LIMITS.team.imageUrlMax}
                            value={teamForm.imageUrl}
                            onChange={(e) =>
                              setTeamForm((m) => ({
                                ...m,
                                imageUrl: e.target.value,
                              }))
                            }
                            placeholder="https://..."
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#101A2C] mb-1">
                            Portrait alt text
                          </label>
                          <input
                            type="text"
                            maxLength={VALIDATION_LIMITS.team.imageAltMax}
                            value={teamForm.imageAlt}
                            onChange={(e) =>
                              setTeamForm((m) => ({
                                ...m,
                                imageAlt: e.target.value,
                              }))
                            }
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#101A2C] mb-1">
                            Status
                          </label>
                          <select
                            value={teamForm.status}
                            onChange={(e) =>
                              setTeamForm((m) => ({
                                ...m,
                                status: e.target.value as 'draft' | 'published',
                              }))
                            }
                            className={inputClass}
                          >
                            <option value="draft">Draft (hidden)</option>
                            <option value="published">Published (live)</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <button
                          type="submit"
                          disabled={saving}
                          className="rounded-full bg-[#101A2C] hover:bg-[#20B486] hover:text-[#101A2C] text-white text-sm font-semibold px-6 py-2.5 min-h-[42px] cursor-pointer disabled:opacity-60"
                        >
                          {editingTeamId ? 'Save changes' : 'Create profile'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setTeamFormOpen(false);
                            setEditingTeamId(null);
                          }}
                          className="studio-pill-btn px-5 py-2.5 min-h-[42px] text-sm cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}

                  {team.length === 0 ? (
                    <div className="rounded-3xl bg-[#F8F9FC] border border-[#E4E8F0] p-10 text-center text-sm text-[#667085]">
                      No team profiles added yet. The Team page stays neutral
                      until you publish approved profiles.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      {team.map((member) => (
                        <article
                          key={member.id}
                          className="rounded-3xl bg-[#F8F9FC] border border-[#D8DFEC] p-6 flex flex-col justify-between gap-4"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <h3 className="font-display font-bold text-[#101A2C] text-lg">
                                {member.name}
                              </h3>
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize shrink-0 ${
                                  member.status === 'published'
                                    ? 'bg-[#E6F7F1] text-[#0F7659]'
                                    : 'bg-[#EDF2FF] text-[#1D4ED8]'
                                }`}
                              >
                                {member.status}
                              </span>
                            </div>
                            <p className="text-xs font-semibold text-[#0F7659] mb-2">
                              {member.role}
                            </p>
                            <p className="text-sm text-[#475467] line-clamp-3">
                              {member.bio}
                            </p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#E4E8F0]">
                            <button
                              type="button"
                              onClick={() => void handleToggleTeamPublish(member)}
                              className="studio-pill-btn px-3 py-1.5 min-h-[34px] text-xs gap-1 cursor-pointer"
                            >
                              {member.status === 'published' ? 'Unpublish' : 'Publish'}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingTeamId(member.id);
                                setTeamForm({
                                  name: member.name,
                                  role: member.role,
                                  bio: member.bio,
                                  imageUrl: member.imageUrl,
                                  imageAlt: member.imageAlt,
                                  status: member.status,
                                });
                                setTeamFormOpen(true);
                              }}
                              className="studio-pill-btn px-3 py-1.5 min-h-[34px] text-xs gap-1 cursor-pointer"
                            >
                              <Pencil className="w-3 h-3" /> Edit
                            </button>
                            {confirmDelete?.kind === 'team' &&
                            confirmDelete.id === member.id ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => void handleConfirmDelete()}
                                  className="rounded-full bg-[#DC2626] text-white text-xs font-semibold px-3 py-1.5 min-h-[34px] cursor-pointer"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDelete(null)}
                                  className="rounded-full bg-white border border-[#D8DFEC] text-[#475467] text-xs font-semibold px-3 py-1.5 min-h-[34px] cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  setConfirmDelete({
                                    kind: 'team',
                                    id: member.id,
                                  })
                                }
                                aria-label={`Delete ${member.name}`}
                                className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#FECACA] bg-white text-[#DC2626] hover:bg-[#FEF2F2] ml-auto cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ---------------- Contact Settings Tab ---------------- */}
              {activeTab === 'settings' && (
                <form
                  onSubmit={(e) => void handleSaveSettings(e)}
                  className="max-w-2xl rounded-3xl bg-[#F8F9FC] border border-[#D8DFEC] p-6 sm:p-8 space-y-5"
                >
                  <div>
                    <h2 className="font-display font-bold text-[#101A2C] text-xl mb-1">
                      Public Contact &amp; Social Details
                    </h2>
                    <p className="text-sm text-[#475467]">
                      Leave any field blank to keep it hidden from the footer
                      and Contact page.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#101A2C] mb-1">
                        Official email
                      </label>
                      <input
                        type="email"
                        maxLength={VALIDATION_LIMITS.contactSettings.emailMax}
                        value={settingsForm.email}
                        onChange={(e) =>
                          setSettingsForm((s) => ({ ...s, email: e.target.value }))
                        }
                        placeholder="hello@example.com"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#101A2C] mb-1">
                        Phone number
                      </label>
                      <input
                        type="text"
                        maxLength={VALIDATION_LIMITS.contactSettings.phoneMax}
                        value={settingsForm.phone}
                        onChange={(e) =>
                          setSettingsForm((s) => ({ ...s, phone: e.target.value }))
                        }
                        placeholder="+250 ..."
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#101A2C] mb-1">
                      Location / Office
                    </label>
                    <input
                      type="text"
                      maxLength={VALIDATION_LIMITS.contactSettings.locationMax}
                      value={settingsForm.location}
                      onChange={(e) =>
                        setSettingsForm((s) => ({
                          ...s,
                          location: e.target.value,
                        }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#101A2C] mb-1">
                        LinkedIn URL
                      </label>
                      <input
                        type="url"
                        maxLength={VALIDATION_LIMITS.contactSettings.socialUrlMax}
                        value={settingsForm.linkedinUrl}
                        onChange={(e) =>
                          setSettingsForm((s) => ({
                            ...s,
                            linkedinUrl: e.target.value,
                          }))
                        }
                        placeholder="https://linkedin.com/..."
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#101A2C] mb-1">
                        GitHub URL
                      </label>
                      <input
                        type="url"
                        maxLength={VALIDATION_LIMITS.contactSettings.socialUrlMax}
                        value={settingsForm.githubUrl}
                        onChange={(e) =>
                          setSettingsForm((s) => ({
                            ...s,
                            githubUrl: e.target.value,
                          }))
                        }
                        placeholder="https://github.com/..."
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#101A2C] mb-1">
                        X URL
                      </label>
                      <input
                        type="url"
                        maxLength={VALIDATION_LIMITS.contactSettings.socialUrlMax}
                        value={settingsForm.xUrl}
                        onChange={(e) =>
                          setSettingsForm((s) => ({ ...s, xUrl: e.target.value }))
                        }
                        placeholder="https://x.com/..."
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-full bg-[#20B486] hover:bg-[#29C494] text-[#101A2C] text-sm font-semibold px-7 py-3 min-h-[44px] cursor-pointer disabled:opacity-60"
                  >
                    {saving ? 'Saving…' : 'Save contact details'}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
