import test from 'node:test'
import assert from 'node:assert/strict'

const checks = [
  ['../first', 'first'],
  ['./first', 'first'],
  ['/first', 'first'],
  ['first', 'first'],
  ['../first/', 'first'],
  ['./first/', 'first'],
  ['/first/', 'first'],
  ['first/', 'first'],

  ['../first/second', 'first::second'],
  ['./first/second', 'first::second'],
  ['/first/second', 'first::second'],
  ['first/second', 'first::second'],
  ['../first/second/', 'first::second'],
  ['./first/second/', 'first::second'],
  ['/first/second/', 'first::second'],
  ['first/second/', 'first::second'],

  ['../first/second/third', 'first::second::third'],
  ['./first/second/third', 'first::second::third'],
  ['/first/second/third', 'first::second::third'],
  ['first/second/third', 'first::second::third'],
  ['../first/second/third/', 'first::second::third'],
  ['./first/second/third/', 'first::second::third'],
  ['/first/second/third/', 'first::second::third'],
  ['first/second/third/', 'first::second::third'],

  ['../mocked-pages-basedir/', ''],
  ['./mocked-pages-basedir/', ''],
  ['/mocked-pages-basedir/', ''],
  ['mocked-pages-basedir/', ''],
  ['../mocked-pages-basedir', ''],
  ['./mocked-pages-basedir', ''],
  ['/mocked-pages-basedir', ''],
  ['mocked-pages-basedir', ''],

  ['../mocked-pages-basedir/first', 'first'],
  ['./mocked-pages-basedir/first', 'first'],
  ['/mocked-pages-basedir/first', 'first'],
  ['mocked-pages-basedir/first', 'first'],
  ['../mocked-pages-basedir/first/', 'first'],
  ['./mocked-pages-basedir/first/', 'first'],
  ['/mocked-pages-basedir/first/', 'first'],
  ['mocked-pages-basedir/first/', 'first'],

  ['../mocked-pages-basedir/mocked-pages-basedir/first', 'first'],
  ['./mocked-pages-basedir/mocked-pages-basedir/first', 'first'],
  ['/mocked-pages-basedir/mocked-pages-basedir/first', 'first'],
  ['mocked-pages-basedir/mocked-pages-basedir/first', 'first'],
  ['../mocked-pages-basedir/mocked-pages-basedir/first/', 'first'],
  ['./mocked-pages-basedir/mocked-pages-basedir/first/', 'first'],
  ['/mocked-pages-basedir/mocked-pages-basedir/first/', 'first'],
  ['mocked-pages-basedir/mocked-pages-basedir/first/', 'first'],

  ['../mocked-pages-basedir/first/second', 'first::second'],
  ['./mocked-pages-basedir/first/second', 'first::second'],
  ['/mocked-pages-basedir/first/second', 'first::second'],
  ['mocked-pages-basedir/first/second', 'first::second'],
  ['../mocked-pages-basedir/first/second/', 'first::second'],
  ['./mocked-pages-basedir/first/second/', 'first::second'],
  ['/mocked-pages-basedir/first/second/', 'first::second'],
  ['mocked-pages-basedir/first/second/', 'first::second'],

  ['../../../../first', 'first'],
  ['../../../../first/', 'first'],
  ['../../../../first/second', 'first::second'],
  ['../../../../first/second/', 'first::second'],

  ['../../../../first/../second', 'second'],
  ['../../../../first/../second/', 'second'],

  ['../first/./second', 'first::second'],
  ['./first/./second', 'first::second'],
  ['/first/./second', 'first::second'],
  ['first/./second', 'first::second'],

  ['', ''],
  [' ', ''],
  ['/', ''],
  ['.', ''],
  ['./', ''],
  ['..', ''],
  ['../', ''],

  ['    first   ', 'first'],
  ['    first/second   ', 'first::second'],

  ['first//second', 'first::second'],
  ['first///second/', 'first::second'],
  ['first///second//', 'first::second'],

  ['/first//second', 'first::second'],
  ['//first///second/', 'first::second'],
  ['///first///second//', 'first::second'],
]

test('cleanKey correctly transforms', (t) => {
  let cleanKey

  t.before(async ({ mock }) => {
    mock.module('../_data/site.js', {
      defaultExport: {
        basePagesFolder: 'mocked-pages-basedir',
      },
    })

    ;({ default: cleanKey } = await import('../_helpers/cleanKey.js'))
  })

  checks.forEach(([testPath, expected]) => {
    t.test(`${testPath} into the expected ${expected}`, () => {
      assert.strictEqual(cleanKey(testPath), expected)
    })
  })
})
