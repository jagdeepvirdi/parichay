import { beforeEach, describe, expect, it } from 'vitest'
import { db, PROFILE_ID } from './db'
import { exportBackupText, restoreBackup } from './backup'
import { parseBackup } from '../lib/backup'

describe('backup and restore', () => {
  beforeEach(async () => {
    await Promise.all([db.profile.clear(), db.groups.clear(), db.contacts.clear()])
  })

  it('restores an exported backup after the data is wiped, keeping group links', async () => {
    await db.profile.put({ id: PROFILE_ID, name: 'Asha', includePhones: false })
    const groupId = (await db.groups.add({ name: 'Meetup', createdAt: 1 })) as number
    await db.contacts.add({ name: 'Ravi', groupId, metAt: 2, note: 'hi' })
    const text = await exportBackupText()

    await Promise.all([db.profile.clear(), db.groups.clear(), db.contacts.clear()])
    await restoreBackup(parseBackup(text)!)

    expect((await db.profile.get(PROFILE_ID))?.name).toBe('Asha')
    const [group] = await db.groups.toArray()
    const [contact] = await db.contacts.toArray()
    expect(group.name).toBe('Meetup')
    expect(contact.groupId).toBe(group.id)
    expect(contact.note).toBe('hi')
  })

  it('replaces existing data rather than merging', async () => {
    await db.contacts.add({ name: 'Old', groupId: null, metAt: 1 })
    await restoreBackup(parseBackup('{"app":"parichay","version":1,"profile":null,"groups":[],"contacts":[{"id":9,"name":"New","groupId":null,"metAt":2}]}')!)
    expect((await db.contacts.toArray()).map((c) => c.name)).toEqual(['New'])
  })
})
