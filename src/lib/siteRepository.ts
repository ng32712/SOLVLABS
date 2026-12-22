import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  CONTACT_FORM_OPTIONS,
  type TeamMember,
  type VerifiedProject,
} from '../data/siteContent';
import { db, handleFirestoreError, OperationType } from './firebase';

/**
 * Bootstrapped verified owner email mirrored in firestore.rules.
 */
export const BOOTSTRAPPED_ADMIN_EMAIL = 'ngabonzizaissa2@gmail.com';

/**
 * Validation constants strictly synchronized with firebase-blueprint.json
 * and firestore.rules.
 */
export const VALIDATION_LIMITS = {
  emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  httpsUrlPattern: /^https:\/\/[^\s]+$/,
  idPattern: /^[a-zA-Z0-9_-]+$/,
  enquiry: {
    nameMin: 1,
    nameMax: 120,
    emailMin: 5,
    emailMax: 160,
    companyMax: 140,
    roleMax: 120,
    descriptionMin: 15,
    descriptionMax: 3000,
    adminNoteMax: 1000,
  },
  project: {
    nameMax: 140,
    industryMax: 100,
    textMax: 1200,
    maxTechTags: 12,
    techTagMax: 40,
    imageUrlMax: 500,
    imageAltMax: 240,
  },
  team: {
    nameMax: 120,
    roleMax: 120,
    bioMax: 800,
    imageUrlMax: 500,
    imageAltMax: 240,
  },
  contactSettings: {
    emailMax: 160,
    phoneMax: 40,
    locationMax: 160,
    socialUrlMax: 300,
  },
} as const;

export type EnquiryStatus = 'new' | 'reviewing' | 'replied' | 'archived';
export type PublicationStatus = 'draft' | 'published';

export interface EnquiryInput {
  name: string;
  email: string;
  company: string;
  role: string;
  helpTopic: string;
  description: string;
  budget: string;
  timeline: string;
  privacyAccepted: boolean;
}

export interface EnquiryRecord extends EnquiryInput {
  id: string;
  status: EnquiryStatus;
  adminNote: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface ManagedProject extends VerifiedProject {
  status: PublicationStatus;
  imageUrl: string;
  imageAlt: string;
  createdBy: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface ManagedProjectInput {
  name: string;
  industry: string;
  challenge: string;
  approach: string;
  solution: string;
  outcomes: string;
  technologies: string[];
  imageUrl: string;
  imageAlt: string;
  status: PublicationStatus;
}

export interface ManagedTeamMember extends TeamMember {
  status: PublicationStatus;
  imageUrl: string;
  imageAlt: string;
  createdBy: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface ManagedTeamMemberInput {
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  imageAlt: string;
  status: PublicationStatus;
}

export interface PublicContactSettings {
  email: string;
  phone: string;
  location: string;
  linkedinUrl: string;
  githubUrl: string;
  xUrl: string;
  updatedAt?: Date | null;
}

function toDate(value: unknown): Date | null {
  if (value instanceof Timestamp) return value.toDate();
  return null;
}

function clamp(value: string, max: number): string {
  return value.trim().slice(0, max);
}

export function isValidSafeOptionalUrl(value: string, maxLen: number): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  return (
    trimmed.length <= maxLen &&
    VALIDATION_LIMITS.httpsUrlPattern.test(trimmed)
  );
}

/* -------------------------------------------------------------------------- */
/* Admin Verification                                                         */
/* -------------------------------------------------------------------------- */

export async function checkIsAdminUser(
  uid: string,
  email: string | null,
  emailVerified: boolean
): Promise<boolean> {
  if (!emailVerified) return false;
  if (email === BOOTSTRAPPED_ADMIN_EMAIL) return true;
  const path = `admins/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

/* -------------------------------------------------------------------------- */
/* Public Reads (bounded for quota efficiency)                                */
/* -------------------------------------------------------------------------- */

export async function fetchPublishedProjects(): Promise<ManagedProject[]> {
  const path = 'projects';
  try {
    const q = query(
      collection(db, path),
      where('status', '==', 'published'),
      limit(30)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        const imageUrl = typeof data.imageUrl === 'string' ? data.imageUrl : '';
        const imageAlt = typeof data.imageAlt === 'string' ? data.imageAlt : '';
        return {
          id: d.id,
          name: String(data.name ?? ''),
          industry: data.industry ? String(data.industry) : undefined,
          challenge: String(data.challenge ?? ''),
          approach: String(data.approach ?? ''),
          solution: String(data.solution ?? ''),
          outcomes: String(data.outcomes ?? ''),
          technologies: Array.isArray(data.technologies)
            ? data.technologies.map(String)
            : [],
          images: imageUrl ? [{ src: imageUrl, alt: imageAlt || String(data.name ?? '') }] : [],
          imageUrl,
          imageAlt,
          status: (data.status === 'published' ? 'published' : 'draft') as PublicationStatus,
          createdBy: String(data.createdBy ?? ''),
          createdAt: toDate(data.createdAt),
          updatedAt: toDate(data.updatedAt),
        };
      })
      .sort((a, b) => (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0));
  } catch (error) {
    console.warn('Could not load published projects:', error);
    return [];
  }
}

export async function fetchPublishedTeam(): Promise<ManagedTeamMember[]> {
  const path = 'team';
  try {
    const q = query(
      collection(db, path),
      where('status', '==', 'published'),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        const imageUrl = typeof data.imageUrl === 'string' ? data.imageUrl : '';
        const imageAlt = typeof data.imageAlt === 'string' ? data.imageAlt : '';
        return {
          id: d.id,
          name: String(data.name ?? ''),
          role: String(data.role ?? ''),
          bio: String(data.bio ?? ''),
          image: imageUrl || undefined,
          imageUrl,
          imageAlt,
          status: (data.status === 'published' ? 'published' : 'draft') as PublicationStatus,
          createdBy: String(data.createdBy ?? ''),
          createdAt: toDate(data.createdAt),
          updatedAt: toDate(data.updatedAt),
        };
      })
      .sort((a, b) => (a.createdAt?.getTime() ?? 0) - (b.createdAt?.getTime() ?? 0));
  } catch (error) {
    console.warn('Could not load published team members:', error);
    return [];
  }
}

export async function fetchContactSettings(): Promise<PublicContactSettings | null> {
  const path = 'settings/contact';
  try {
    const snap = await getDoc(doc(db, 'settings', 'contact'));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      email: typeof data.email === 'string' ? data.email : '',
      phone: typeof data.phone === 'string' ? data.phone : '',
      location: typeof data.location === 'string' ? data.location : '',
      linkedinUrl: typeof data.linkedinUrl === 'string' ? data.linkedinUrl : '',
      githubUrl: typeof data.githubUrl === 'string' ? data.githubUrl : '',
      xUrl: typeof data.xUrl === 'string' ? data.xUrl : '',
      updatedAt: toDate(data.updatedAt),
    };
  } catch (error) {
    console.warn('Could not load contact settings:', error);
    return null;
  }
}

/* -------------------------------------------------------------------------- */
/* Enquiries (public create, admin read/update/delete)                        */
/* -------------------------------------------------------------------------- */

export async function submitEnquiry(input: EnquiryInput): Promise<string> {
  const path = 'enquiries';
  const limits = VALIDATION_LIMITS.enquiry;
  const helpTopic = CONTACT_FORM_OPTIONS.helpTopics.includes(input.helpTopic)
    ? input.helpTopic
    : 'Not sure';
  const budget =
    input.budget === '' ||
    CONTACT_FORM_OPTIONS.budgetRanges.includes(input.budget)
      ? input.budget
      : '';
  const timeline =
    input.timeline === '' ||
    CONTACT_FORM_OPTIONS.timelines.includes(input.timeline)
      ? input.timeline
      : '';

  const payload = {
    name: clamp(input.name, limits.nameMax),
    email: clamp(input.email, limits.emailMax),
    company: clamp(input.company, limits.companyMax),
    role: clamp(input.role, limits.roleMax),
    helpTopic,
    description: clamp(input.description, limits.descriptionMax),
    budget,
    timeline,
    privacyAccepted: input.privacyAccepted === true,
    status: 'new' as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    const ref = await addDoc(collection(db, path), payload);
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function listAllEnquiries(): Promise<EnquiryRecord[]> {
  const path = 'enquiries';
  try {
    const q = query(
      collection(db, path),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        name: String(data.name ?? ''),
        email: String(data.email ?? ''),
        company: String(data.company ?? ''),
        role: String(data.role ?? ''),
        helpTopic: String(data.helpTopic ?? ''),
        description: String(data.description ?? ''),
        budget: String(data.budget ?? ''),
        timeline: String(data.timeline ?? ''),
        privacyAccepted: Boolean(data.privacyAccepted),
        status: (['new', 'reviewing', 'replied', 'archived'].includes(
          String(data.status)
        )
          ? data.status
          : 'new') as EnquiryStatus,
        adminNote: typeof data.adminNote === 'string' ? data.adminNote : '',
        createdAt: toDate(data.createdAt),
        updatedAt: toDate(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateEnquiryStatus(
  enquiryId: string,
  status: EnquiryStatus,
  adminNote: string
): Promise<void> {
  const path = `enquiries/${enquiryId}`;
  try {
    await updateDoc(doc(db, 'enquiries', enquiryId), {
      status,
      adminNote: clamp(adminNote, VALIDATION_LIMITS.enquiry.adminNoteMax),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteEnquiry(enquiryId: string): Promise<void> {
  const path = `enquiries/${enquiryId}`;
  try {
    await deleteDoc(doc(db, 'enquiries', enquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

/* -------------------------------------------------------------------------- */
/* Projects Admin CRUD                                                        */
/* -------------------------------------------------------------------------- */

export async function listAllProjects(): Promise<ManagedProject[]> {
  const path = 'projects';
  try {
    const q = query(collection(db, path), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        const imageUrl = typeof data.imageUrl === 'string' ? data.imageUrl : '';
        const imageAlt = typeof data.imageAlt === 'string' ? data.imageAlt : '';
        return {
          id: d.id,
          name: String(data.name ?? ''),
          industry: data.industry ? String(data.industry) : undefined,
          challenge: String(data.challenge ?? ''),
          approach: String(data.approach ?? ''),
          solution: String(data.solution ?? ''),
          outcomes: String(data.outcomes ?? ''),
          technologies: Array.isArray(data.technologies)
            ? data.technologies.map(String)
            : [],
          images: imageUrl ? [{ src: imageUrl, alt: imageAlt || String(data.name ?? '') }] : [],
          imageUrl,
          imageAlt,
          status: (data.status === 'published' ? 'published' : 'draft') as PublicationStatus,
          createdBy: String(data.createdBy ?? ''),
          createdAt: toDate(data.createdAt),
          updatedAt: toDate(data.updatedAt),
        };
      })
      .sort((a, b) => (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

function sanitizeProjectPayload(input: ManagedProjectInput) {
  const l = VALIDATION_LIMITS.project;
  const cleanTech = input.technologies
    .map((t) => clamp(t, l.techTagMax))
    .filter(Boolean)
    .slice(0, l.maxTechTags);
  return {
    name: clamp(input.name, l.nameMax),
    industry: clamp(input.industry, l.industryMax),
    challenge: clamp(input.challenge, l.textMax),
    approach: clamp(input.approach, l.textMax),
    solution: clamp(input.solution, l.textMax),
    outcomes: clamp(input.outcomes, l.textMax),
    technologies: cleanTech,
    imageUrl: clamp(input.imageUrl, l.imageUrlMax),
    imageAlt: clamp(input.imageAlt, l.imageAltMax),
    status: input.status,
  };
}

export async function createProject(
  input: ManagedProjectInput,
  uid: string
): Promise<string> {
  const path = 'projects';
  try {
    const ref = await addDoc(collection(db, path), {
      ...sanitizeProjectPayload(input),
      createdBy: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateProject(
  projectId: string,
  input: ManagedProjectInput
): Promise<void> {
  const path = `projects/${projectId}`;
  try {
    await updateDoc(doc(db, 'projects', projectId), {
      ...sanitizeProjectPayload(input),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteProject(projectId: string): Promise<void> {
  const path = `projects/${projectId}`;
  try {
    await deleteDoc(doc(db, 'projects', projectId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

/* -------------------------------------------------------------------------- */
/* Team Admin CRUD                                                            */
/* -------------------------------------------------------------------------- */

export async function listAllTeamMembers(): Promise<ManagedTeamMember[]> {
  const path = 'team';
  try {
    const q = query(collection(db, path), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        const imageUrl = typeof data.imageUrl === 'string' ? data.imageUrl : '';
        const imageAlt = typeof data.imageAlt === 'string' ? data.imageAlt : '';
        return {
          id: d.id,
          name: String(data.name ?? ''),
          role: String(data.role ?? ''),
          bio: String(data.bio ?? ''),
          image: imageUrl || undefined,
          imageUrl,
          imageAlt,
          status: (data.status === 'published' ? 'published' : 'draft') as PublicationStatus,
          createdBy: String(data.createdBy ?? ''),
          createdAt: toDate(data.createdAt),
          updatedAt: toDate(data.updatedAt),
        };
      })
      .sort((a, b) => (a.createdAt?.getTime() ?? 0) - (b.createdAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

function sanitizeTeamPayload(input: ManagedTeamMemberInput) {
  const l = VALIDATION_LIMITS.team;
  return {
    name: clamp(input.name, l.nameMax),
    role: clamp(input.role, l.roleMax),
    bio: clamp(input.bio, l.bioMax),
    imageUrl: clamp(input.imageUrl, l.imageUrlMax),
    imageAlt: clamp(input.imageAlt, l.imageAltMax),
    status: input.status,
  };
}

export async function createTeamMember(
  input: ManagedTeamMemberInput,
  uid: string
): Promise<string> {
  const path = 'team';
  try {
    const ref = await addDoc(collection(db, path), {
      ...sanitizeTeamPayload(input),
      createdBy: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateTeamMember(
  memberId: string,
  input: ManagedTeamMemberInput
): Promise<void> {
  const path = `team/${memberId}`;
  try {
    await updateDoc(doc(db, 'team', memberId), {
      ...sanitizeTeamPayload(input),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteTeamMember(memberId: string): Promise<void> {
  const path = `team/${memberId}`;
  try {
    await deleteDoc(doc(db, 'team', memberId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

/* -------------------------------------------------------------------------- */
/* Contact Settings Admin Save                                                */
/* -------------------------------------------------------------------------- */

export async function saveContactSettings(
  settings: PublicContactSettings,
  uid: string
): Promise<void> {
  const path = 'settings/contact';
  const l = VALIDATION_LIMITS.contactSettings;
  const payload = {
    email: clamp(settings.email, l.emailMax),
    phone: clamp(settings.phone, l.phoneMax),
    location: clamp(settings.location, l.locationMax),
    linkedinUrl: clamp(settings.linkedinUrl, l.socialUrlMax),
    githubUrl: clamp(settings.githubUrl, l.socialUrlMax),
    xUrl: clamp(settings.xUrl, l.socialUrlMax),
    updatedBy: uid,
    updatedAt: serverTimestamp(),
  };
  try {
    await setDoc(doc(db, 'settings', 'contact'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
