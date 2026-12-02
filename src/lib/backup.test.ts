import { describe, expect, it } from 'vitest'
import { buildBackup, parseBackup, backupFileName } from './backup'

const sample = {
  profile: { name: 'Asha', includePhones: false, sections: [{ id: 's1', name: 'Kitchen' }] },
  groups: [{ id: 1, name: 'Meetup', createdAt: 10 }],
  contacts: [
    { id: 5, name: 'Ravi', groupId: 1, metAt: 20, note: 'Met at expo', extras: [{ id: 'e1', kind: 'link' as const, scope: 'work', label: 'Blog', value: 'ravi.dev' }] },
    { id: 6, name: 'Meera', groupId: null, metAt: 30 },
  ],
}

describe('backup', () => {
  it('round-trips profile, groups and contacts', () => {
    const parsed = parseBackup(buildBackup(sample, 123))
    expect(parsed).not.toBeNull()
    expect(parsed?.exportedAt).toBe(123)
    expect(parsed?.profile?.includePhones).toBe(false)
    expect(parsed?.groups).toEqual(sample.groups)
    expect(parsed?.contacts).toEqual(sample.contacts)
  })

  it('accepts an empty profile', () => {
    expect(parseBackup(buildBackup({ profile: null, groups: [], contacts: [] }))?.profile).toBeNull()
  })

  it('rejects non-JSON, other apps and unknown versions', () => {
    expect(parseBackup('not json')).toBeNull()
    expect(parseBackup('{"app":"other","version":1,"groups":[],"contacts":[]}')).toBeNull()
    expect(parseBackup('{"app":"parichay","version":99,"groups":[],"contacts":[]}')).toBeNull()
    expect(parseBackup('[]')).toBeNull()
  })

  it('rejects malformed records', () => {
    expect(parseBackup('{"app":"parichay","version":1,"groups":[],"contacts":[{"id":1}]}')).toBeNull()
    expect(parseBackup('{"app":"parichay","version":1,"groups":[{"id":"x"}],"contacts":[]}')).toBeNull()
  })

  it('detaches contacts whose group is missing from the file', () => {
    const text = JSON.stringify({ app: 'parichay', version: 1, groups: [], contacts: [{ id: 1, name: 'A', groupId: 9, metAt: 1 }] })
    expect(parseBackup(text)?.contacts[0].groupId).toBeNull()
  })

  it('names the file by date', () => {
    expect(backupFileName(new Date('2026-12-02T10:00:00Z'))).toBe('parichay-backup-2026-12-02.json')
  })
})
