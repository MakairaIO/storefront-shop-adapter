// Minimal fake data for the local demo shop. Replaces @faker-js/faker, which is
// large, ESM-only since v10 and flagged by security advisories in older versions.

const FIRST_NAMES = [
  'Anna',
  'Ben',
  'Clara',
  'David',
  'Emma',
  'Felix',
  'Hannah',
  'Jonas',
  'Lena',
  'Max',
  'Mia',
  'Paul',
]

const LAST_NAMES = [
  'Becker',
  'Fischer',
  'Hoffmann',
  'Koch',
  'Meyer',
  'Müller',
  'Richter',
  'Schmidt',
  'Schneider',
  'Wagner',
  'Weber',
  'Wolf',
]

function pick<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)]
}

export function fakeUuid(): string {
  const cryptoApi = (globalThis as { crypto?: Crypto }).crypto

  // randomUUID is only available in secure contexts (https, localhost) and Node >= 19
  if (cryptoApi && typeof cryptoApi.randomUUID === 'function') {
    return cryptoApi.randomUUID()
  }

  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
    const random = (Math.random() * 16) | 0
    const value = char === 'x' ? random : (random & 0x3) | 0x8
    return value.toString(16)
  })
}

export function fakeUser(): {
  id: string
  firstname: string
  lastname: string
  email: string
} {
  const firstname = pick(FIRST_NAMES)
  const lastname = pick(LAST_NAMES)
  const email = `${firstname}.${lastname}@example.com`
    .toLowerCase()
    .replace('ü', 'ue')

  return { id: fakeUuid(), firstname, lastname, email }
}
