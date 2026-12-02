import type { ProfileFields, Section } from './profileFields'

export const BACKUP_APP = 'parichay'
export const BACKUP_VERSION = 1

export interface BackupProfile extends ProfileFields {
  includePhones: boolean
  sections?: Section[]
  photo?: string
}
export interface BackupGroup {
  id: number
  name: string
  createdAt: number
}
export interface BackupContact extends ProfileFields {
  id: number
  groupId: number | null
  note?: string
  metAt: number
}

export interface BackupData {
  app: typeof BACKUP_APP
  version: number
  exportedAt: number
  profile: BackupProfile | null
  groups: BackupGroup[]
  contacts: BackupContact[]
}

export function buildBackup(
  parts: { profile: BackupProfile | null; groups: BackupGroup[]; contacts: BackupContact[] },
  now = Date.now(),
): string {
  const data: BackupData = { app: BACKUP_APP, version: BACKUP_VERSION, exportedAt: now, ...parts }
  return JSON.stringify(data, null, 2)
}

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
const isNumber = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value)

/** Parses and validates a backup file. Returns null for anything that isn't a Parichay backup we understand. */
export function parseBackup(text: string): BackupData | null {
  let raw: unknown
  try {
    raw = JSON.parse(text)
  } catch {
    return null
  }
  if (!isObject(raw) || raw.app !== BACKUP_APP || raw.version !== BACKUP_VERSION) return null
  if (!Array.isArray(raw.groups) || !Array.isArray(raw.contacts)) return null

  let profile: BackupProfile | null = null
  if (raw.profile !== null && raw.profile !== undefined) {
    if (!isObject(raw.profile) || typeof raw.profile.name !== 'string') return null
    const { id: _id, ...rest } = raw.profile
    profile = { ...(rest as unknown as BackupProfile), includePhones: rest.includePhones !== false }
  }

  const groups: BackupGroup[] = []
  for (const group of raw.groups) {
    if (!isObject(group) || !isNumber(group.id) || typeof group.name !== 'string' || !isNumber(group.createdAt)) return null
    groups.push({ id: group.id, name: group.name, createdAt: group.createdAt })
  }
  const groupIds = new Set(groups.map((group) => group.id))

  const contacts: BackupContact[] = []
  for (const contact of raw.contacts) {
    if (!isObject(contact) || !isNumber(contact.id) || typeof contact.name !== 'string' || !isNumber(contact.metAt)) return null
    const groupId = isNumber(contact.groupId) && groupIds.has(contact.groupId) ? contact.groupId : null
    contacts.push({ ...(contact as unknown as BackupContact), groupId })
  }

  return { app: BACKUP_APP, version: BACKUP_VERSION, exportedAt: isNumber(raw.exportedAt) ? raw.exportedAt : 0, profile, groups, contacts }
}

export function backupFileName(now = new Date()): string {
  return `parichay-backup-${now.toISOString().slice(0, 10)}.json`
}
