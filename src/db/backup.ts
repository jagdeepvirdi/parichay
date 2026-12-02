import { db, PROFILE_ID } from './db'
import { buildBackup, type BackupContact, type BackupData, type BackupGroup } from '../lib/backup'

export async function exportBackupText(): Promise<string> {
  const [profile, groups, contacts] = await Promise.all([db.profile.get(PROFILE_ID), db.groups.toArray(), db.contacts.toArray()])
  let profileFields = null
  if (profile) {
    const { id: _id, ...rest } = profile
    profileFields = rest
  }
  return buildBackup({
    profile: profileFields,
    groups: groups as BackupGroup[],
    contacts: contacts as BackupContact[],
  })
}

/** Replaces everything on this device with the backup, atomically. */
export async function restoreBackup(data: BackupData): Promise<void> {
  await db.transaction('rw', db.profile, db.groups, db.contacts, async () => {
    await Promise.all([db.profile.clear(), db.groups.clear(), db.contacts.clear()])
    if (data.profile) await db.profile.put({ ...data.profile, id: PROFILE_ID })
    await db.groups.bulkAdd(data.groups)
    await db.contacts.bulkAdd(data.contacts)
  })
}
